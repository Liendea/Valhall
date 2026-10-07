import { defineArrayMember, defineField, defineType } from "sanity";

// En rad kort. Byggsten i aboutSection.content — korten numreras 01, 02 …
// inom sitt eget block.
export default defineType({
  name: "cardBlock",
  title: "Kortblock",
  type: "object",
  fields: [
    defineField({
      name: "cards",
      title: "Kort",
      type: "array",
      of: [defineArrayMember({ type: "card" })],
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: { cards: "cards" },
    prepare({ cards }) {
      const titles = (cards ?? []).map((c: { title?: string }) => c.title);
      return {
        title: `Kort (${titles.length})`,
        subtitle: titles.filter(Boolean).join(", "),
      };
    },
  },
});
