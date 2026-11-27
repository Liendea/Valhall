import { defineArrayMember, defineField } from "sanity";

// Sektionslistan som delas av homePage och page. En ny sektionstyp läggs
// till här (en rad i `of`), i pageBuilderProjection i queries.ts om den
// refererar andra dokument, och som ett case i PageBuilder.tsx.
export const pageBuilderField = defineField({
  name: "pageBuilder",
  title: "Sections",
  type: "array",
  of: [
    defineArrayMember({ type: "accordionSection" }),
    defineArrayMember({ type: "aboutSection" }),
    defineArrayMember({ type: "trainerSection" }),
    defineArrayMember({ type: "pricingSection" }),
    defineArrayMember({ type: "scheduleSection" }),
    defineArrayMember({ type: "membershipSection" }),
    defineArrayMember({ type: "ctaSection" }),
    defineArrayMember({ type: "trialSection" }),
    defineArrayMember({ type: "classTypesSection" }),
    // Inte sektioner — saknar rubrik och ankare
    defineArrayMember({ type: "textBlock" }),
    defineArrayMember({ type: "buttonBlock" }),
  ],
  // Två sektioner med samma ankare ger två element med samma id —
  // en länk till ankaret skulle då alltid hamna på den första.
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
});
