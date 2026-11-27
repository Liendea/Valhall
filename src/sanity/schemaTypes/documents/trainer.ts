import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "trainer",
  title: "Trainer",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    // Valfri kort loop som spelas när man hovrar över tränarkortet.
    // Stillbilden ovan visas annars, och alltid på touchskärmar.
    defineField({
      name: "hoverVideo",
      title: "Hover-video",
      description:
        "Valfri. Kort loop (3–8 s, stående 3:4, utan ljud, helst under 2 MB) som spelas när man hovrar över kortet.",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
    }),
    defineField({ name: "bio", type: "text", rows: 4 }),
    defineField({
      name: "classes",
      title: "Träningspass",
      type: "array",
      description: "Passen tränaren kan hålla. Välj bland Träningspass.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "classType" }] })],
      validation: (Rule) => Rule.unique(),
    }),
  ],
  preview: {
    select: { title: "name", media: "photo" },
  },
});
