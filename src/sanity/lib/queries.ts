import { groq } from "next-sanity";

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

// Hämtar hela pageBuilder i ett svep. Dereferensen sker bara villkorligt
// per section-typ (`_type == "x" => {...}`) — annars får varje sektion bara
// råa referens-pekare (_ref) istället för det faktiska innehållet.
//
// aboutSection och accordionSection behöver ingen egen gren här: `cards`/`items`
// är embeddade objekt (inte referenser), så `...` returnerar dem redan i
// sin helhet. Bara sektioner som REFERERAR andra dokument (trainer,
// membershipProduct, classType) behöver en villkorlig `->`-dereferens.
export const homePageQuery = groq`
*[_type == "homePage"][0]{
  heroTitle,
  heroSubtitle,
  heroImage,
  heroButtons[]{ _key, label, variant, linkType, target, href },
  pageBuilder[]{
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
        product->{ _id, name, price, description, billingPeriod }
      }
    },
    _type == "scheduleSection" => {
      "schedule": ${weeklyScheduleProjection}
    }
  }
}
`;

export const siteSettingsQuery = groq`
*[_type == "siteSettings"][0]{
  siteName, logo, navLinks[]{ _key, label, target }, swishNumber, openingHours, socialLinks,
  contactEmail, contactPhone, address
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

export const membershipProductByIdQuery = groq`
*[_type == "membershipProduct" && _id == $id][0]{
  _id, name, price, description, billingPeriod
}
`;
