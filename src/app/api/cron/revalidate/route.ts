import { revalidatePath } from "next/cache";

// Vercel Cron anropar den här adressen (GET /api/cron/revalidate) varje natt
// strax efter midnatt svensk tid (schemat ligger i vercel.json).
//
// Varför: startsidan förrenderas och cachas. "Idag" i schemat och nästa pass
// i CTA-sektionen räknas ut när sidan renderas, inte när den besöks, och
// sidan renderas annars bara om när något publiceras i Sanity. Utan det här
// kan schemat visa fel dag tills nästa ändring i Studio.
//
// Säkerhet: Vercel skickar CRON_SECRET som Bearer-token. Utan rätt token
// svarar vi 401, så ingen utomstående kan tvinga fram omrenderingar.

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  // Hela sajten under rotlayouten: startsidan och CMS-sidor kan båda
  // innehålla schemasektionen. Omrenderingen sker vid nästa besök.
  revalidatePath("/", "layout");

  return Response.json({ revalidated: true, at: new Date().toISOString() });
}
