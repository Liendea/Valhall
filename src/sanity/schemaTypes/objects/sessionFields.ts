import { defineArrayMember, defineField } from "sanity";

// Fält som både ordinarie pass (scheduleSession) och extrapass
// (extraSession) har. Delas härifrån så de inte glider isär.

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export const sessionFields = [
  defineField({
    name: "classType",
    title: "Pass",
    type: "reference",
    to: [{ type: "classType" }],
    validation: (Rule) => Rule.required(),
  }),
  defineField({
    name: "startTime",
    title: "Starttid",
    type: "string",
    description: "HH:MM, t.ex. 18:00",
    validation: (Rule) => Rule.required().regex(TIME, { name: "HH:MM" }),
  }),
  defineField({
    name: "endTime",
    title: "Sluttid",
    type: "string",
    description: "HH:MM, t.ex. 19:30",
    // Strängjämförelse fungerar eftersom regexen tvingar fram nollutfyllt HH:MM.
    validation: (Rule) =>
      Rule.required()
        .regex(TIME, { name: "HH:MM" })
        .custom((end, context) => {
          const start = (context.parent as { startTime?: string } | undefined)
            ?.startTime;
          return start && end && end <= start
            ? "Sluttiden måste vara efter starttiden"
            : true;
        }),
  }),
  defineField({
    name: "trainers",
    title: "Tränare",
    type: "array",
    of: [defineArrayMember({ type: "reference", to: [{ type: "trainer" }] })],
    validation: (Rule) => Rule.unique(),
  }),
];

export const sessionPreviewSelect = {
  name: "classType.name",
  start: "startTime",
  end: "endTime",
  trainer0: "trainers.0.name",
  trainer1: "trainers.1.name",
};

type PreviewValues = Record<
  keyof typeof sessionPreviewSelect,
  string | undefined
>;

export function sessionTitle({ name, start, end }: PreviewValues) {
  return `${start ?? "--:--"}–${end ?? "--:--"}  ${name ?? "Inget pass valt"}`;
}

export function sessionTrainers({ trainer0, trainer1 }: PreviewValues) {
  return [trainer0, trainer1].filter(Boolean).join(", ");
}
