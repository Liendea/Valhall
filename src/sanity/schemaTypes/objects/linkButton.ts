import { defineField, defineType } from "sanity";

import { linkFields, linkPreview } from "./shared/linkFields";

// En knapp som leder någonstans: en sektion på startsidan, en sida skapad i
// Studio eller en adress (extern, eller en sida på sajten som sökväg). Används av
// heroButtons på homePage.
export default defineType({
  name: "linkButton",
  title: "Knapp",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Knapptext",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "variant",
      title: "Utseende",
      type: "string",
      options: {
        list: [
          { title: "Primary", value: "primary" },
          { title: "Simple", value: "simple" },
        ],
        layout: "radio",
      },
      initialValue: "primary",
      validation: (Rule) => Rule.required(),
    }),
    ...linkFields,
  ],
  preview: linkPreview,
});
