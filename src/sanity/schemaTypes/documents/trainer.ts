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
