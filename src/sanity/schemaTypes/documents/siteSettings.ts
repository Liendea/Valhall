import { defineArrayMember, defineField, defineType } from "sanity";

// Singleton — bara ett dokument av den här typen ska någonsin existera.
// Enforcement sker i sanity.config.ts (Studio-strukturen), inte i schemat
// själv (Sanity har ingen inbyggd "singleton"-flagga på schema-nivå).

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "siteName", type: "string" }),
    defineField({ name: "logo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "navLinks",
      title: "Menylänkar",
      type: "array",
      of: [defineArrayMember({ type: "navLink" })],
    }),
    defineField({
      name: "navButton",
      title: "Knapp i menyn",
      description:
        'Knappen till höger i menyn, t.ex. "Bli medlem". Lämna tom för att dölja den.',
      type: "linkButton",
    }),
    defineField({
      name: "footerLinks",
      title: "Footerlänkar",
      description: "Länkarna längst ner i footern, t.ex. integritetspolicy",
      type: "array",
      of: [defineArrayMember({ type: "navLink" })],
    }),
    defineField({
      name: "swishNumber",
      title: "Swish number",
      type: "string",
      description: "Numret QR-koden på betalsidan genereras mot",
    }),
    defineField({
      name: "openingHours",
      title: "Opening hours",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "openingHoursRow",
          fields: [
            defineField({ name: "day", type: "string" }),
            defineField({
              name: "hours",
              type: "string",
              description: 'e.g. "16-21" eller "Stängt"',
            }),
          ],
          preview: {
            select: { title: "day", subtitle: "hours" },
          },
        }),
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "platform",
              type: "string",
              options: { list: ["Instagram", "Facebook", "TikTok"] },
            }),
            defineField({ name: "url", type: "url" }),
          ],
        }),
      ],
    }),
    defineField({ name: "contactEmail", type: "string" }),
    defineField({ name: "contactPhone", type: "string" }),
    defineField({ name: "address", type: "text", rows: 3 }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
