import { defineArrayMember, defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// Generisk accordion-sektion — används för FAQ, värderingar m.m.
// Datan har samma form överallt (rubrik + text), så en typ räcker.
// Vad sektionen handlar om styrs av title i sectionHeaderFields.

export default defineType({
  name: "accordionSection",
  title: "Accordion Section",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [defineArrayMember({ type: "accordionItem" })],
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: { title: "title", items: "items" },
    prepare({ title, items }) {
      const count = items?.length ?? 0;
      return {
        title: `Sektion - ${title || "untitled"}`,
        subtitle: `${count} ${count === 1 ? "item" : "items"}`,
      };
    },
  },
});
