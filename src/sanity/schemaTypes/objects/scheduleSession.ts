import { defineArrayMember, defineField, defineType } from "sanity";

import { WEEKDAYS, weekdayIndex } from "../../lib/weekdays";
import { sessionFields, sessionPreviewSelect, sessionTitle, sessionTrainers } from "./sessionFields";

// Ett ordinarie pass som upprepas varje vecka på den dag det ligger under
// i weeklySchedule. `cancellations` ställer in enstaka tillfällen utan att
// passet försvinner från schemat.

export default defineType({
  name: "scheduleSession",
  title: "Pass",
  type: "object",
  fields: [
    ...sessionFields,
    defineField({
      name: "cancellations",
      title: "Inställda tillfällen",
      description:
        "Lägg till ett datum när just det här passet är inställt. Övriga veckor går det som vanligt.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "cancellation",
          fields: [
            defineField({
              name: "date",
              title: "Datum",
              type: "date",
              options: { dateFormat: "YYYY-MM-DD" },
              // Datumet måste ligga på samma veckodag som passet — annars
              // skulle inställningen aldrig slå igenom.
              validation: (Rule) =>
                Rule.required().custom((date, context) => {
                  if (!date) return true;
                  const dayField = context.path?.[0];
                  const expected = WEEKDAYS.findIndex((d) => d.field === dayField);
                  if (expected === -1) return true;
                  const actual = weekdayIndex(date);
                  return actual === expected
                    ? true
                    : `${date} är en ${WEEKDAYS[actual].label.toLowerCase()}, men passet går på ${WEEKDAYS[expected].label.toLowerCase()}ar`;
                }),
            }),
            defineField({
              name: "reason",
              title: "Anledning",
              type: "string",
              description: "Valfritt — visas på hemsidan",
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
  ],
  preview: {
    select: { ...sessionPreviewSelect, cancelled: "cancellations.0.date" },
    prepare(values) {
      const trainers = sessionTrainers(values);
      return {
        title: sessionTitle(values),
        subtitle: [trainers, values.cancelled && "har inställda datum"].filter(Boolean).join(" · "),
      };
    },
  },
});
