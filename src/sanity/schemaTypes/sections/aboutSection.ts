import { defineArrayMember, defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// "Om klubben"-sektionen. Fungerar som en liten page builder: under
// sektionsrubriken lägger redaktören block i valfri ordning. En ny blocktyp
// (t.ex. tabell) läggs till som ett objekt i objects/ och en rad i `of` här,
// plus ett case i AboutSection.tsx.

export default defineType({
  name: "aboutSection",
  title: "About Section",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "content",
      title: "Innehåll",
      type: "array",
      of: [
        defineArrayMember({ type: "cardBlock" }),
        defineArrayMember({ type: "textBlock" }),
        defineArrayMember({ type: "accordionBlock" }),
        defineArrayMember({ type: "imageCarousel" }),
      ],
    }),
    // ÄLDRE FÄLT — korten låg här innan `content` fanns. Visas bara om det
    // fortfarande finns kort kvar, och frontend använder dem bara när
    // `content` är tomt. Ta bort fältet (och fallbacken i AboutSection.tsx)
    // när korten är flyttade till ett kortblock.
    defineField({
      name: "cards",
      title: "Kort (gamla fältet)",
      description: "Flytta korten till ett Kortblock under Innehåll och töm sedan den här listan.",
      type: "array",
      of: [defineArrayMember({ type: "card" })],
      deprecated: { reason: "Ersatt av Innehåll → Kortblock" },
      hidden: ({ value }) => !value || value.length === 0,
    }),
  ],
  preview: {
    select: { title: "title", content: "content" },
    prepare({ title, content }) {
      return {
        title: `About: ${title || "untitled"}`,
        subtitle: `${content?.length ?? 0} block`,
      };
    },
  },
});
