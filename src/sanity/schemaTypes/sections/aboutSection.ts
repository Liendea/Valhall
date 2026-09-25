import { defineArrayMember, defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// "Om klubben"-sektionen — de fyra korten
// (Vegvisir / Klubben / Thaiboxning / Glädje mod & respekt).
// Korten embeddas — de återanvänds aldrig utanför sin sektion.

export default defineType({
  name: "aboutSection",
  title: "Cards",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "cards",
      title: "Om föreningen",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "card",
          fields: [
            defineField({
              name: "title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({ name: "body", type: "text", rows: 3 }),
            defineField({
              name: "buttonText",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "buttonVariant",
              title: "Button variant",
              type: "string",
              options: {
                list: [
                  { title: "Simple", value: "simple" },
                  { title: "Primary", value: "primary" },
                ],
                layout: "radio",
              },
              initialValue: "simple",
              validation: (Rule) => Rule.required(),
            }),
          ],

          preview: {
            select: { title: "title", media: "icon" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return { title: ` ${title || "untitled"}` };
    },
  },
});
