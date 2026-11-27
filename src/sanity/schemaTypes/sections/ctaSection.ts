import { defineArrayMember, defineField, defineType } from "sanity";

import { BEGINNER_LEVELS, CLASS_LEVELS } from "../../lib/classLevels";

type Parent = { showNextClass?: boolean } | undefined;
const hideWithoutNextClass = ({ parent }: { parent?: unknown }) =>
  !(parent as Parent)?.showNextClass;

// Avslutande uppmaning att komma på ett första pass. Kortet med nästa pass
// räknas fram ur veckoschemat i webbläsaren (se NextClassCard), så det
// stämmer även när sidan är cachad.
export default defineType({
  name: "ctaSection",
  title: "CTA Section",
  type: "object",
  fieldsets: [
    { name: "nextClass", title: "Kort med nästa pass", options: { collapsible: true } },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Etikett",
      description: "Kort text ovanför rubriken, t.ex. Gratis provpass",
      type: "string",
    }),
    defineField({
      name: "title",
      title: "Rubrik",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "text",
      title: "Text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "button",
      title: "Knapp",
      description: "Huvudknappen – visas fylld",
      type: "linkButton",
    }),
    defineField({
      name: "secondaryButton",
      title: "Andra knapp",
      type: "linkButton",
    }),
    defineField({
      name: "points",
      title: "Punkter",
      description: "Korta svar på vanliga farhågor. Numreras 01, 02, 03.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: "showNextClass",
      title: "Visa nästa pass",
      type: "boolean",
      fieldset: "nextClass",
    }),
    defineField({
      name: "nextClassLabel",
      title: "Rubrik på kortet",
      type: "string",
      fieldset: "nextClass",
      hidden: hideWithoutNextClass,
    }),
    defineField({
      name: "nextClassLevels",
      title: "Nivåer",
      description:
        "Kortet visar nästa pass med någon av de här nivåerna. Inget valt = alla pass.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: CLASS_LEVELS.map((level) => ({ title: level, value: level })),
        layout: "grid",
      },
      fieldset: "nextClass",
      hidden: hideWithoutNextClass,
    }),
    // ÄLDRE FÄLT — från den första CTA-designen med rullande texter. Visas
    // bara så länge det har innehåll; frontend använder det inte längre.
    defineField({
      name: "animatedTexts",
      title: "Animerade texter (gamla fältet)",
      description: "Används inte längre. Flytta texten till Text ovan och töm fältet.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      deprecated: { reason: "Ersatt av Text och Punkter" },
      hidden: ({ value }) => !(value as unknown[] | undefined)?.length,
    }),
  ],
  initialValue: {
    eyebrow: "Gratis provpass",
    title: "Första passet är på oss",
    text: "Ingen förkunskap, ingen åldersgräns. Ta med träningskläder och kom ner – vi tar hand om resten.",
    points: [
      "Du behöver inte vara vältränad",
      "Kontakten anpassas efter din nivå",
      "Barn, ungdomar, vuxna – och tjejpass",
    ],
    showNextClass: true,
    nextClassLabel: "Nästa nybörjarpass",
    nextClassLevels: [...BEGINNER_LEVELS],
  },
  preview: {
    select: { title: "title", eyebrow: "eyebrow" },
    prepare({ title, eyebrow }) {
      return {
        title: `CTA – ${title || "Utan rubrik"}`,
        subtitle: eyebrow || undefined,
      };
    },
  },
});
