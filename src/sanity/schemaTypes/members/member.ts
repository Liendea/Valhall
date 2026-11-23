import { defineField, defineType } from "sanity";

// Medlemsregistret. Ligger i ett eget, privat dataset (se
// SANITY_MEMBERS_DATASET) och visas i Studio-workspacet "Medlemsregister".
// Dokumenten skapas av servern när någon skickar medlemsformuläret —
// status och Stripe-fälten ska bara ändras av servern/webhooken.

const MEMBER_TYPE_TITLES: Record<string, string> = {
  adult: "Vuxen",
  youth: "Ungdom",
  child: "Barn",
};

const STATUSES = [
  { title: "Väntar på betalning", value: "pending" },
  { title: "Aktiv", value: "active" },
  { title: "Betalning misslyckades", value: "past_due" },
  { title: "Uppsagd (löper ut)", value: "cancelling" },
  { title: "Avslutad", value: "cancelled" },
];

export default defineType({
  name: "member",
  title: "Medlem",
  type: "document",
  groups: [
    { name: "person", title: "Person", default: true },
    { name: "membership", title: "Medlemskap" },
    { name: "consent", title: "Samtycken" },
  ],
  fields: [
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "membership",
      options: { list: STATUSES, layout: "radio" },
      readOnly: true,
    }),
    defineField({
      name: "memberType",
      title: "Medlemstyp",
      type: "string",
      group: "membership",
      options: {
        list: [
          { title: "Vuxen", value: "adult" },
          { title: "Ungdom", value: "youth" },
          { title: "Barn", value: "child" },
        ],
      },
      readOnly: true,
    }),
    defineField({
      name: "membership",
      title: "Valt medlemskap",
      type: "object",
      group: "membership",
      readOnly: true,
      description: "Kopia av produkten vid köptillfället",
      fields: [
        defineField({ name: "productId", type: "string" }),
        defineField({ name: "name", type: "string" }),
        defineField({ name: "price", title: "Pris (SEK)", type: "number" }),
        defineField({
          name: "billingPeriod",
          type: "string",
          options: {
            list: [
              { title: "Månadsvis", value: "monthly" },
              { title: "Årsvis", value: "yearly" },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "stripeCheckoutSessionId",
      type: "string",
      group: "membership",
      readOnly: true,
    }),
    defineField({
      name: "stripeCustomerId",
      type: "string",
      group: "membership",
      readOnly: true,
    }),
    defineField({
      name: "stripeSubscriptionId",
      type: "string",
      group: "membership",
      readOnly: true,
    }),

    defineField({
      name: "firstName",
      title: "Förnamn",
      type: "string",
      group: "person",
    }),
    defineField({
      name: "lastName",
      title: "Efternamn",
      type: "string",
      group: "person",
    }),
    defineField({
      name: "personalNumber",
      title: "Personnummer",
      type: "string",
      group: "person",
    }),
    defineField({
      name: "phone",
      title: "Telefon",
      type: "string",
      group: "person",
    }),
    defineField({
      name: "email",
      title: "E-post",
      type: "string",
      group: "person",
    }),
    defineField({
      name: "address",
      title: "Adress",
      type: "object",
      group: "person",
      fields: [
        defineField({ name: "street", title: "Gatuadress", type: "string" }),
        defineField({
          name: "postalCode",
          title: "Postnummer",
          type: "string",
        }),
        defineField({ name: "city", title: "Ort", type: "string" }),
      ],
    }),
    defineField({
      name: "guardian",
      title: "Vårdnadshavare",
      type: "object",
      group: "person",
      hidden: ({ document }) => document?.memberType === "adult",
      fields: [
        defineField({ name: "firstName", title: "Förnamn", type: "string" }),
        defineField({ name: "lastName", title: "Efternamn", type: "string" }),
        defineField({ name: "phone", title: "Telefon", type: "string" }),
        defineField({ name: "email", title: "E-post", type: "string" }),
      ],
    }),
    defineField({
      name: "emergencyContact",
      title: "Anhörig vid akut händelse",
      type: "object",
      group: "person",
      fields: [
        defineField({ name: "name", title: "Namn", type: "string" }),
        defineField({ name: "phone", title: "Telefon", type: "string" }),
      ],
    }),

    defineField({
      name: "mediaConsent",
      title: "Godkänner bilder/video i sociala medier",
      type: "boolean",
      group: "consent",
    }),
    defineField({
      name: "privacyConsentAt",
      title: "Godkände integritetspolicyn",
      type: "datetime",
      group: "consent",
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: "Efternamn",
      name: "lastNameAsc",
      by: [
        { field: "lastName", direction: "asc" },
        { field: "firstName", direction: "asc" },
      ],
    },
    {
      title: "Senast registrerad",
      name: "createdDesc",
      by: [{ field: "_createdAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      firstName: "firstName",
      lastName: "lastName",
      status: "status",
      memberType: "memberType",
    },
    prepare({ firstName, lastName, status, memberType }) {
      const statusTitle =
        STATUSES.find((s) => s.value === status)?.title ?? "Okänd status";
      return {
        title: [firstName, lastName].filter(Boolean).join(" ") || "Namnlös",
        subtitle: `${MEMBER_TYPE_TITLES[memberType as string] ?? "Okänd typ"} · ${statusTitle}`,
      };
    },
  },
});
