import { defineArrayMember, defineField, defineType } from "sanity";

// En accordion utan egen sektionsrubrik. Byggsten i aboutSection.content —
// accordionSection är motsvarigheten som egen sektion på sidan.
export default defineType({
  name: "accordionBlock",
  title: "Accordion",
  type: "object",
  fields: [
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [defineArrayMember({ type: "accordionItem" })],
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: { items: "items" },
    prepare({ items }) {
      const count = items?.length ?? 0;
      return { title: `Accordion (${count})` };
    },
  },
});
