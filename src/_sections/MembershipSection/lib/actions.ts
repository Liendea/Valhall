"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { groq } from "next-sanity";

import { client } from "@/sanity/lib/client";
import { getMembersClient } from "@/sanity/lib/membersClient";
import { getStripe } from "@/lib/stripe";
import type { MembershipFormState, MembershipOption } from "../types/types";
import { validateMembership } from "./validation";

const productByIdQuery = groq`
*[_type == "membershipProduct" && _id == $id][0]{
  _id, name, price, billingPeriod, memberType
}
`;

const GENERIC_ERROR =
  "Något gick fel när anmälan skulle skickas. Försök igen om en stund.";

// Stripes lägsta belopp för en debitering i SEK. Ett lägre pris (t.ex. 0 kr
// av misstag i Sanity) får Stripe att avvisa hela sessionen.
const STRIPE_MIN_SEK = 3;

// Flöde:
// 1. Validera formuläret
// 2. Slå upp priset i Sanity (aldrig från formuläret — det går att ändra)
// 3. Spara medlemmen i det privata datasetet med status "pending"
// 4. Skapa en Stripe Checkout-session med medlemmens _id som referens
// 5. Skicka vidare till Stripe. Webhooken sätter sedan status "active".
export async function createMembership(
  _prevState: MembershipFormState,
  formData: FormData,
): Promise<MembershipFormState> {
  const { data, fieldErrors } = validateMembership(formData);
  if (!data) {
    return { message: "Kontrollera de markerade fälten.", fieldErrors };
  }

  const product = await client
    .withConfig({ useCdn: false })
    .fetch<MembershipOption | null>(productByIdQuery, { id: data.productId });

  if (
    !product ||
    product.memberType !== data.memberType ||
    (product.billingPeriod !== "monthly" && product.billingPeriod !== "yearly")
  ) {
    return {
      message:
        "Det valda medlemskapet finns inte längre. Ladda om sidan och försök igen.",
    };
  }

  if (!Number.isFinite(product.price) || product.price < STRIPE_MIN_SEK) {
    // Felet ligger i Sanity, inte hos användaren — logga så att det syns i Vercel
    console.error(
      "[createMembership] Ogiltigt pris på produkt",
      product._id,
      product.price,
    );
    return {
      message:
        "Medlemskapet går inte att teckna just nu. Kontakta klubben så hjälper vi dig.",
    };
  }

  const h = await headers();
  const origin =
    process.env.SITE_URL ?? h.get("origin") ?? `https://${h.get("host")}`;
  // Avbryter man i Stripe hamnar man på sidan man kom från
  const cancelUrl = h.get("referer") ?? origin;
  const payerEmail = data.guardian?.email ?? data.email;

  const members = getMembersClient();
  let memberId: string | undefined;
  let checkoutUrl: string;

  try {
    const member = await members.create({
      _type: "member",
      status: "pending",
      memberType: data.memberType,
      membership: {
        productId: product._id,
        name: product.name,
        price: product.price,
        billingPeriod: product.billingPeriod,
      },
      firstName: data.firstName,
      lastName: data.lastName,
      personalNumber: data.personalNumber,
      phone: data.phone || undefined,
      email: data.email || undefined,
      address: {
        street: data.street,
        postalCode: data.postalCode,
        city: data.city,
      },
      guardian: data.guardian ?? undefined,
      emergencyContact: {
        name: data.emergencyName,
        phone: data.emergencyPhone,
      },
      mediaConsent: data.mediaConsent,
      privacyConsentAt: new Date().toISOString(),
    });
    memberId = member._id;

    const session = await getStripe().checkout.sessions.create({
      mode: "subscription",
      locale: "sv",
      customer_email: payerEmail,
      // Kopplar betalningen till medlemmen — läses av webhooken.
      // Bara id:t skickas till Stripe, inga personuppgifter i metadata.
      client_reference_id: memberId,
      metadata: { memberId },
      subscription_data: { metadata: { memberId } },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "sek",
            unit_amount: Math.round(product.price * 100), // öre
            recurring: {
              interval: product.billingPeriod === "monthly" ? "month" : "year",
            },
            product_data: { name: product.name },
          },
        },
      ],
      success_url: `${origin}/medlemskap/tack`,
      cancel_url: cancelUrl,
    });

    if (!session.url) throw new Error("Stripe returned no checkout URL");

    await members
      .patch(memberId)
      .set({ stripeCheckoutSessionId: session.id })
      .commit();

    checkoutUrl = session.url;
  } catch (error) {
    console.error("[createMembership]", error);
    // Spara inga personuppgifter för en anmälan som aldrig gick igenom
    if (memberId) await members.delete(memberId).catch(() => undefined);
    return { message: GENERIC_ERROR };
  }

  // redirect() kastar internt, så den ligger utanför try/catch
  redirect(checkoutUrl);
}
