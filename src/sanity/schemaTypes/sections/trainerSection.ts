import { defineArrayMember, defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// Refererar `trainer`-dokument snarare än att embedda — samma tränare kan
// dyka upp i både trainerSection och i schemat (weeklySchedule), och ska redigeras på
// ett ställe.

export default defineType({
  name: "trainerSection",
  title: "Trainer Section",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "trainers",
      title: "Trainers",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "trainer" }] })],
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return { title: `Sektion - ${title || "untitled"}` };
    },
  },
});
