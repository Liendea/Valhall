import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "ctaSection",
  title: "CTA Section",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Rubrik",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "animatedTexts",
      title: "Animerade texter",
      description: "Visas en i taget i den ordning de står här",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.required().min(1),
    }),

    defineField({
      name: "button",
      title: "Knapp",
      type: "linkButton",
    }),
  ],
  preview: {
    select: { title: "title", texts: "animatedTexts" },
    prepare({ title, texts }) {
      return {
        title: `CTA – ${title || "Utan rubrik"}`,
        subtitle: (texts ?? []).join(" · ") || undefined,
      };
    },
  },
});
