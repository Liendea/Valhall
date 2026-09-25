import { defineField, defineType } from "sanity";

export default defineType({
  name: "scheduleClass",
  title: "Schedule Class",
  type: "document",
  fields: [
    defineField({
      name: "className",
      title: "Class name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "day",
      type: "string",
      options: {
        list: [
          "Måndag",
          "Tisdag",
          "Onsdag",
          "Torsdag",
          "Fredag",
          "Lördag",
          "Söndag",
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startTime",
      type: "string",
      description: "e.g. 18:00",
    }),
    defineField({ name: "endTime", type: "string", description: "e.g. 19:00" }),
    defineField({
      name: "trainer",
      type: "reference",
      to: [{ type: "trainer" }],
    }),
  ],
  preview: {
    select: { title: "className", subtitle: "day" },
  },
});
