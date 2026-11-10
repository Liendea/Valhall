import { groq } from "next-sanity";

// Räknar ut färdig href för allt som byggs med linkFields (navLink,
// linkButton). Frontend behöver då inte känna till länktyperna.
// Länkar utan linkType (sparade innan fältet fanns) är sektionslänkar.
// En sida utan slug, eller ett tomt mål, ger null — filtrera bort dem.
const linkHref = `select(
  linkType == "page" => "/" + page->slug.current,
  linkType == "url" => href,
  defined(target) => "/#" + target
)`;
const link = `_key, label, "href": ${linkHref}`;

// Delas av ordinarie pass och extrapass.
const session = `_key, startTime, endTime, classType->{ _id, name, level }, trainers[]->{ _id, name }`;
const recurring = `${session}, cancellations[]{ _key, date, reason }`;

// Schemat är en singleton — hämtas direkt i stället för via referens.
// Sortering och inställda/extra pass räknas ut i buildWeek() på frontend.
const weeklyScheduleProjection = `*[_type == "weeklySchedule"][0]{
  monday[]{ ${recurring} },
  tuesday[]{ ${recurring} },
  wednesday[]{ ${recurring} },
  thursday[]{ ${recurring} },
  friday[]{ ${recurring} },
  saturday[]{ ${recurring} },
  sunday[]{ ${recurring} },
  closedDays[]{ _key, date, reason },
  extraSessions[]{ ${session}, date, note }
}`;

// Knapparna i en buttonBlock får färdig href, precis som navLinks.
const buttonBlockProjection = `buttons[]{ ${link}, variant }`;

// Projektion för en pageBuilder-array — delas av startsidan och sidor.
// Dereferensen sker bara villkorligt per sektionstyp (`_type == "x" => {...}`),
// annars får sektionen bara råa referens-pekare (_ref) i stället för innehållet.
//
// Sektioner med enbart embeddade objekt (accordionSection, textBlock, …)
// behöver ingen gren: `...` returnerar dem i sin helhet. Grenar behövs för
// referenser (trainer, membershipProduct) och för knappar, vars href räknas
// ut här (buttonBlock, även inuti aboutSection.content).
const pageBuilderProjection = `
  ...,
  "anchor": anchor.current,
  _type == "trainerSection" => {
    trainers[]->{ _id, name, photo, bio, "classes": classes[]->name }
  },
  _type == "pricingSection" => {
    products[]{
      _key,
      buttonText,
      buttonVariant,
      product->{ _id, name, price, description, billingPeriod, memberType }
    }
  },
  _type == "scheduleSection" => {
    "schedule": ${weeklyScheduleProjection}
  },
  _type == "aboutSection" => {
    items[]{ _key, title, body, image },
    cta{ ${link}, variant },
    // Gamla layouten, används bara tills items är ifyllt
    content[]{
      ...,
      _type == "buttonBlock" => { ${buttonBlockProjection} }
    }
  },
  _type == "buttonBlock" => { ${buttonBlockProjection} }
`;

export const homePageQuery = groq`
*[_type == "homePage"][0]{
  heroTitle,
  heroSubtitle,
  heroImage,
  heroButtons[]{ ${link}, variant },
  pageBuilder[]{ ${pageBuilderProjection} }
}
`;

export const siteSettingsQuery = groq`
*[_type == "siteSettings"][0]{
  siteName, logo,
  navLinks[]{ ${link} },
  footerLinks[]{ ${link} },
  swishNumber,
  openingHours[]{ _key, day, hours },
  socialLinks[]{ _key, platform, url },
  contactEmail, contactPhone, address
}
`;

export const pageBySlugQuery = groq`
*[_type == "page" && slug.current == $slug][0]{
  title,
  pageBuilder[]{ ${pageBuilderProjection} }
}
`;

// Används av /varukorg och /betala — hämtar produkter direkt, inte via
// homePage. Om kundkorgen bara sparar produkt-_id:n i klientstate och
// re-fetchar priset här vid betalning (istället för att bära med sig priset
// från startsidan hela vägen) kan priset aldrig bli inaktuellt om det ändras
// i Sanity mellan sidladdning och betalning.
export const membershipProductsQuery = groq`
*[_type == "membershipProduct"] | order(sortOrder asc){
  _id, name, price, description, billingPeriod
}
`;

// Produkter som kan väljas i medlemsformuläret: har medlemstyp och
// återkommande betalning. Priset visas bara — servern slår upp det igen
// vid inskick (se MembershipSection/actions.ts).
export const membershipFormProductsQuery = groq`
*[_type == "membershipProduct"
  && memberType in ["adult", "youth", "child"]
  && billingPeriod in ["monthly", "yearly"]
] | order(sortOrder asc){
  _id, name, price, billingPeriod, memberType
}
`;

export const membershipProductByIdQuery = groq`
*[_type == "membershipProduct" && _id == $id][0]{
  _id, name, price, description, billingPeriod
}
`;
