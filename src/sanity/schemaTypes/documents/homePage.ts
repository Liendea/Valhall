import { defineArrayMember, defineField, defineType } from "sanity";

// Singleton, precis som siteSettings. Hero ligger som fasta fält direkt på
// dokumentet (position ändras aldrig) — pageBuilder är där redaktören kan
// lägga till/ta bort/ordna om de rörliga sektionerna.

export default defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({
      name: "heroTitle",
      title: "Hero title",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "pageBuilder",
      title: "Sections",
      type: "array",
      of: [
        defineArrayMember({ type: "accordionSection" }),
        defineArrayMember({ type: "aboutSection" }),
        defineArrayMember({ type: "trainerSection" }),
        defineArrayMember({ type: "pricingSection" }),
        defineArrayMember({ type: "scheduleSection" }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Home Page" };
    },
  },
});
