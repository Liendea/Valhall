import { defineField, defineType } from "sanity";

import { richTextBlock } from "./shared/richTextBlock";

export default defineType({
  name: "accordionItem",
  title: "Accordion Item",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Rubrik",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Text",
      type: "array",
      of: [richTextBlock],
    }),
    // ÄLDRE FÄLT — ren text utan länkar, från innan `body` fanns. Visas bara
    // om det fortfarande har innehåll, och frontend använder det bara när
    // `body` är tomt. Ta bort fältet (och fallbacken i Accordion.tsx) när
    // texterna är flyttade.
    defineField({
      name: "text",
      title: "Text (gamla fältet)",
      description: "Flytta texten till fältet Text ovan och töm sedan det här.",
      type: "text",
      rows: 4,
      deprecated: { reason: "Ersatt av Text med stöd för länkar" },
      hidden: ({ value }) => !value,
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
    prepare({ title }) {
      return {
        title: title || "Accordion item",
      };
    },
  },
});
