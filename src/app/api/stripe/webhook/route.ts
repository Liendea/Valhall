import type Stripe from "stripe";
import { groq } from "next-sanity";

import { getStripe } from "@/lib/stripe";
import { getMembersClient } from "@/sanity/lib/membersClient";

// Stripe anropar den här adressen (POST /api/stripe/webhook) när något händer
// med en betalning eller prenumeration. Det är bara här medlemmens status
// ändras.
//
// Säkerhet: varje anrop är signerat med STRIPE_WEBHOOK_SECRET. Signaturen
// kontrolleras mot den råa bodyn innan något annat görs, så ett förfalskat
// anrop kan aldrig markera en medlem som betald.
//
// Svar: 200 = mottaget (även om eventet ignoreras), 400 = ogiltig signatur,
// 500 = tillfälligt fel → Stripe försöker igen automatiskt.

type MemberStatus =
  "pending" | "active" | "cancelling" | "cancelled" | "past_due";

type MemberPatch = {
  status?: MemberStatus;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
};

const memberIdBySubscriptionQuery = groq`
*[_type == "member" && stripeSubscriptionId == $subscriptionId][0]._id
`;

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[stripe-webhook] Missing STRIPE_WEBHOOK_SECRET");
    return new Response("Webhook not configured", { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return new Response("Missing signature", { status: 400 });
  }

  // Signaturen räknas på exakt de bytes Stripe skickade — därför text(),
  // inte json(), som skulle tolka om bodyn.
  const body = await request.text();

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, secret);
  } catch (error) {
    console.warn("[stripe-webhook] Invalid signature", error);
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    await handleEvent(event);
  } catch (error) {
    console.error(`[stripe-webhook] Failed to handle ${event.type}`, error);
    return new Response("Handler error", { status: 500 });
  }

  return Response.json({ received: true });
}

async function handleEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object;
      const memberId =
        session.client_reference_id ?? session.metadata?.memberId;
      // Vissa betalsätt bekräftas i efterhand — då kommer
      // async_payment_succeeded senare och sätter "active".
      const paid =
        session.payment_status === "paid" ||
        session.payment_status === "no_payment_required";

      await updateMember(memberId, {
        ...(paid && { status: "active" }),
        stripeCustomerId: idOf(session.customer),
        stripeSubscriptionId: idOf(session.subscription),
      });
      return;
    }

    case "checkout.session.async_payment_failed": {
      const session = event.data.object;
      await updateMember(
        session.client_reference_id ?? session.metadata?.memberId,
        { status: "past_due" },
      );
      return;
    }

    // Varje lyckad dragning, även förnyelser varje månad/år
    case "invoice.paid": {
      const invoice = event.data.object;
      await updateMember(await memberIdFromInvoice(invoice), {
        status: "active",
      });
      return;
    }

    case "invoice.payment_failed": {
      const invoice = event.data.object;
      await updateMember(await memberIdFromInvoice(invoice), {
        status: "past_due",
      });
      return;
    }

    // Uppsägning via kundportalen, eller ändrad status efter misslyckad dragning
    case "customer.subscription.updated": {
      const subscription = event.data.object;
      const status = statusFromSubscription(subscription);
      if (!status) return;
      await updateMember(await memberIdFromSubscription(subscription), {
        status,
      });
      return;
    }

    // Prenumerationen har upphört helt (uppsägningstiden är slut)
    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      await updateMember(await memberIdFromSubscription(subscription), {
        status: "cancelled",
      });
      return;
    }

    default:
      // Andra events ignoreras men kvitteras, annars skickar Stripe dem igen
      return;
  }
}

function statusFromSubscription(
  subscription: Stripe.Subscription,
): MemberStatus | undefined {
  switch (subscription.status) {
    case "canceled":
      return "cancelled";
    case "past_due":
    case "unpaid":
      return "past_due";
    case "active":
    case "trialing":
      // Uppsagd men löper till periodens slut
      return subscription.cancel_at_period_end || subscription.cancel_at
        ? "cancelling"
        : "active";
    default:
      // "incomplete" m.fl. — första betalningen pågår, checkout-eventet sköter det
      return undefined;
  }
}

async function memberIdFromSubscription(subscription: Stripe.Subscription) {
  return (
    subscription.metadata?.memberId ??
    (await findMemberIdBySubscription(subscription.id))
  );
}

async function memberIdFromInvoice(invoice: Stripe.Invoice) {
  const details = invoice.parent?.subscription_details;
  if (!details) return undefined; // Inte en prenumerationsfaktura
  return (
    details.metadata?.memberId ??
    (await findMemberIdBySubscription(idOf(details.subscription)))
  );
}

async function findMemberIdBySubscription(subscriptionId: string | undefined) {
  if (!subscriptionId) return undefined;
  const id = await getMembersClient().fetch<string | null>(
    memberIdBySubscriptionQuery,
    { subscriptionId },
  );
  return id ?? undefined;
}

async function updateMember(
  memberId: string | null | undefined,
  patch: MemberPatch,
) {
  if (!memberId) {
    console.warn("[stripe-webhook] Event without memberId, skipped", patch);
    return;
  }

  const fields = Object.fromEntries(
    Object.entries(patch).filter(([, value]) => value !== undefined),
  );
  if (Object.keys(fields).length === 0) return;

  const members = getMembersClient();
  // Medlemmen kan ha raderats i Studio. Då finns inget att uppdatera, och ett
  // fel här skulle bara få Stripe att försöka igen i onödan.
  const exists = await members.getDocument(memberId);
  if (!exists) {
    console.warn("[stripe-webhook] Member not found, skipped", memberId);
    return;
  }

  await members.patch(memberId).set(fields).commit();
}

// Stripe skickar antingen ett id eller ett helt objekt beroende på expand
function idOf(value: string | { id: string } | null | undefined) {
  if (!value) return undefined;
  return typeof value === "string" ? value : value.id;
}
