import { defineArrayMember, defineField, defineType } from "sanity";

import { WEEKDAYS } from "../../lib/weekdays";

// Singleton (se structure.ts). En fast lista per veckodag i stället för
// dag-dokument: veckodagar kan inte dupliceras eller hamna i fel ordning,
// och en tom dag betyder helt enkelt att inga pass går.
//
// Ordinarie veckan ligger under fliken "Veckoschema". Tillfälliga ändringar
// (stängda dagar, extrapass) under "Ändringar"; enstaka inställda pass
// sätts direkt på passet.

export default defineType({
  name: "weeklySchedule",
  title: "Schema",
  type: "document",
  groups: [
    { name: "week", title: "Veckoschema", default: true },
    { name: "changes", title: "Ändringar" },
  ],
  fields: [
    ...WEEKDAYS.map(({ field, label }) =>
      defineField({
        name: field,
        title: label,
        type: "array",
        group: "week",
        of: [defineArrayMember({ type: "scheduleSession" })],
      }),
    ),
    defineField({
      name: "closedDays",
      title: "Stängda dagar",
      description:
        "Alla ordinarie pass den dagen visas som inställda. Extrapass samma datum visas ändå.",
      type: "array",
      group: "changes",
      of: [
        defineArrayMember({
          type: "object",
          name: "closedDay",
          fields: [
            defineField({
              name: "date",
              title: "Datum",
              type: "date",
              options: { dateFormat: "YYYY-MM-DD" },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "reason",
              title: "Anledning",
              type: "string",
              description: "Valfritt — visas på hemsidan, t.ex. \"Julafton\"",
            }),
          ],
          preview: { select: { title: "date", subtitle: "reason" } },
        }),
      ],
      validation: (Rule) =>
        Rule.custom((items: { date?: string }[] | undefined) => {
          const dates = (items ?? []).map((i) => i.date).filter(Boolean);
          return new Set(dates).size === dates.length ? true : "Samma datum finns flera gånger";
        }),
    }),
    defineField({
      name: "extraSessions",
      title: "Extrapass",
      description: "Pass som bara går ett visst datum. Kan tas bort när datumet har passerat.",
      type: "array",
      group: "changes",
      of: [defineArrayMember({ type: "extraSession" })],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Schema" };
    },
  },
});
