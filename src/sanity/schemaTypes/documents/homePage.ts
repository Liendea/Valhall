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
      name: "heroButtons",
      title: "Hero buttons",
      description: "Knapparna under hero-texten. Lämna tom för inga knappar.",
      type: "array",
      of: [defineArrayMember({ type: "linkButton" })],
      validation: (Rule) => Rule.max(3),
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
        // Inte en sektion — saknar rubrik och ankare, se objects/textBlock.ts
        defineArrayMember({ type: "textBlock" }),
        defineArrayMember({ type: "imageCarousel" }),
      ],
      // Två sektioner med samma ankare ger två element med samma id —
      // menylänken skulle då alltid hamna på den första.
      validation: (Rule) =>
        Rule.custom((sections) => {
          const anchors = ((sections ?? []) as { anchor?: { current?: string } }[])
            .map((section) => section.anchor?.current)
            .filter(Boolean);
          const duplicate = anchors.find((a, i) => anchors.indexOf(a) !== i);
          return duplicate
            ? `Ankaret "${duplicate}" används av flera sektioner`
            : true;
        }),
    }),
  ],
  preview: {
    prepare() {
      return { title: "Home Page" };
    },
  },
});
