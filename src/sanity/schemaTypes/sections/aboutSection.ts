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
        defineArrayMember({ type: "buttonBlock" }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", content: "content" },
    prepare({ title, content }) {
      return {
        title: `Sektion - ${title || "untitled"}`,
        subtitle: `${content?.length ?? 0} block`,
      };
    },
  },
});
