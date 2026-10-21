import { defineField, defineType } from "sanity";

// Ett kort (rubrik, text, knapp). Används i cardBlock.
export default defineType({
  name: "card",
  title: "Card",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "body", type: "text", rows: 3 }),
    // Varianten står före texten eftersom den avgör om texten behövs alls.
    defineField({
      name: "buttonVariant",
      title: "Knapp",
      type: "string",
      options: {
        list: [
          { title: "Simple", value: "simple" },
          { title: "Primary", value: "primary" },
          { title: "Ingen knapp", value: "none" },
        ],
        layout: "radio",
      },
      initialValue: "primary",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "buttonText",
      title: "Knapptext",
      type: "string",
      hidden: ({ parent }) => parent?.buttonVariant === "none",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const variant = (context.parent as { buttonVariant?: string })
            ?.buttonVariant;
          if (variant === "none" || value) return true;
          return "Knapptext krävs när kortet har en knapp";
        }),
    }),
  ],
  preview: { select: { title: "title" } },
});
