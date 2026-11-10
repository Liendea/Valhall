import { defineField, defineType } from "sanity";

import { richTextBlock } from "./shared/richTextBlock";

// En punkt i "Om föreningen". Bilden ligger på punkten i stället för i en
// separat bildlista, så att bild och text inte kan hamna i otakt när
// redaktören ändrar ordning. Bilden beskärs på frontend (kvadrat på desktop,
// 4:3 på mobil) utifrån hotspoten.
export default defineType({
  name: "aboutItem",
  title: "Punkt",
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
    defineField({
      name: "image",
      title: "Bild",
      type: "image",
      description:
        "Visas när punkten är vald. Använd hotspot (redigera bilden) för att välja vad som ska synas.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Bildbeskrivning",
          type: "string",
          description: "Beskriv vad bilden visar. Läses upp av skärmläsare.",
          validation: (Rule) => Rule.required(),
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", media: "image" },
    prepare({ title, media }) {
      return { title: title || "Punkt", media };
    },
  },
});
