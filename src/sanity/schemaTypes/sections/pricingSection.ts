import { defineArrayMember, defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// Refererar `membershipProduct` — samma dokument som varukorgen/betalflödet
// läser priset från. Det är poängen: priset finns bara på ett ställe.
//
// buttonText/buttonVariant hör INTE hemma på membershipProduct — den
// dokumenttypen återanvänds av varukorgen/betalflödet som inte bryr sig om
// knapptext på startsidan. De hör hemma här, på wrappern runt referensen,
// precis som aboutSection.cards har sina egna knappfält.

export default defineType({
  name: "pricingSection",
  title: "Pricing Section",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "products",
      title: "Membership products",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "pricingCard",
          fields: [
            defineField({
              name: "product",
              title: "Membership product",
              type: "reference",
              to: [{ type: "membershipProduct" }],
              validation: (Rule) => Rule.required(),
            }),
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
            select: { title: "product.name", subtitle: "product.price" },
            prepare({ title, subtitle }) {
              return {
                title,
                subtitle: subtitle ? `${subtitle} kr` : undefined,
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return { title: `Sektion - ${title || "untitled"}` };
    },
  },
});
