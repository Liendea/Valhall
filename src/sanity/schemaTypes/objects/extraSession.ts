import { defineField, defineType } from "sanity";

import { sessionFields, sessionPreviewSelect, sessionTitle, sessionTrainers } from "./sessionFields";

// Ett pass som bara går ett specifikt datum (t.ex. öppen matta på en
// helgdag). Visas även om dagen är markerad som stängd.

export default defineType({
  name: "extraSession",
  title: "Extrapass",
  type: "object",
  fields: [
    defineField({
      name: "date",
      title: "Datum",
      type: "date",
      options: { dateFormat: "YYYY-MM-DD" },
      validation: (Rule) => Rule.required(),
    }),
    ...sessionFields,
    defineField({
      name: "note",
      title: "Notering",
      type: "string",
      description: "Valfritt — visas på hemsidan",
    }),
  ],
  preview: {
    select: { ...sessionPreviewSelect, date: "date" },
    prepare(values) {
      return {
        title: `${values.date ?? "Inget datum"}  ${sessionTitle(values)}`,
        subtitle: sessionTrainers(values),
      };
    },
  },
});
