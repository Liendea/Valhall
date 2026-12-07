import { defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// Ett kort per träningspass. Korten hämtas automatiskt från Träningspass
// (namn, nivå, målgrupp, beskrivning, bild) — ett nytt pass i Studio får
// alltså ett kort utan att sektionen behöver ändras.
export default defineType({
  name: "classTypesSection",
  title: "Hitta ditt pass",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "priceTag",
      title: "Pristext",
      description: "Visas stort bredvid rubriken, t.ex. 0 kr. Lämna tomt för att dölja.",
      type: "string",
    }),
    defineField({
      name: "cardButton",
      // Fältnamnet behålls så att befintligt innehåll i Sanity följer med
      title: "Knapp under korten",
      description: "En knapp för hela sektionen, under korten – länka till schemat.",
      type: "linkButton",
    }),
  ],
  initialValue: {
    title: "Hitta ditt pass",
    subtitle: "Första gången är alltid gratis – välj det som passar dig",
    priceTag: "0 kr",
  },
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return { title: `Hitta ditt pass – ${title || "Utan rubrik"}`, subtitle: "Alla träningspass" };
    },
  },
});
