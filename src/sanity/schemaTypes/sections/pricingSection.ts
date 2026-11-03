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
            // Varianten står före texten eftersom den avgör om texten behövs alls
            defineField({
              name: "buttonVariant",
              title: "Button variant",
              type: "string",
              options: {
                list: [
                  { title: "Simple", value: "simple" },
                  { title: "Primary", value: "primary" },
                  { title: "Ingen knapp", value: "none" },
                ],
                layout: "radio",
              },
              initialValue: "simple",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "buttonText",
              type: "string",
              hidden: ({ parent }) => parent?.buttonVariant === "none",
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const variant = (context.parent as { buttonVariant?: string })
                    ?.buttonVariant;
                  if (variant === "none" || value) return true;
                  return "Knapptext krävs när kortet har en knapp";
                }),
            }),
          ],
          preview: {
            select: { title: "product.name", subtitle: "product.price" },
            prepare({ title, subtitle }) {
              return {
                title,
                subtitle:
                  typeof subtitle === "number" ? `${subtitle} kr` : undefined,
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", products: "products" },
    prepare({ title, products }) {
      const count = products?.length ?? 0;
      return {
        title: `Sektion - ${title || "untitled"}`,
        subtitle: `${count} ${count === 1 ? "Priskort" : "Priskort"}`,
      };
    },
  },
});
