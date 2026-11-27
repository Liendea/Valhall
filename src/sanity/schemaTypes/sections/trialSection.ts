import { defineArrayMember, defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// Sektion som sänker tröskeln för första passet: att det är gratis, hur man
// gör (numrerade steg) och svar på nybörjarnas vanligaste frågor.
export default defineType({
  name: "trialSection",
  title: "Prova på",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "headline",
      title: "Stor rubrik",
      type: "string",
    }),
    defineField({
      name: "headlineAccent",
      title: "Stor rubrik, rad 2",
      description: "Visas i accentfärgen under rubriken",
      type: "string",
    }),
    defineField({
      name: "steps",
      title: "Steg",
      description: "Numreras 01, 02, 03",
      type: "array",
      of: [
        defineArrayMember({
          name: "trialStep",
          title: "Steg",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Rubrik",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({ name: "text", title: "Text", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: "buttons",
      title: "Knappar",
      description: "Den första knappen visas fylld",
      type: "array",
      of: [defineArrayMember({ type: "linkButton" })],
      validation: (Rule) => Rule.max(2),
    }),
    defineField({
      name: "faqTitle",
      title: "Rubrik över frågorna",
      type: "string",
    }),
    defineField({
      name: "questions",
      title: "Frågor",
      type: "array",
      of: [
        defineArrayMember({
          name: "trialQuestion",
          title: "Fråga",
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Fråga",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({ name: "answer", title: "Svar", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: "faqLink",
      title: "Länk till fler frågor",
      type: "linkButton",
    }),
  ],
  initialValue: {
    title: "Prova på",
    subtitle: "Ditt första pass är gratis",
    headline: "Gratis.",
    headlineAccent: "Bara att komma.",
    steps: [
      {
        _key: "step1",
        _type: "trialStep",
        title: "Välj ett pass i schemat",
        text: "Nybörjare 13+, barnpass 7–13 år, tjejpass eller familjepass.",
      },
      {
        _key: "step2",
        _type: "trialStep",
        title: "Ta med träningskläder",
        text: "Och dig själv – mer behövs inte.",
      },
      {
        _key: "step3",
        _type: "trialStep",
        title: "Kom ner till Videtäppan",
        text: "Rallarvägen 17, Åkersberga.",
      },
    ],
    faqTitle: "Inför första passet",
    questions: [
      {
        _key: "q1",
        _type: "trialQuestion",
        question: "Måste jag vara vältränad?",
        answer: "Nej. Ingen förkunskap och ingen åldersgräns – du börjar där du är.",
      },
      {
        _key: "q2",
        _type: "trialQuestion",
        question: "Kommer jag att bli slagen?",
        answer: "Kontakt ingår i sporten, men den anpassas efter varje persons nivå.",
      },
      {
        _key: "q3",
        _type: "trialQuestion",
        question: "Kan mitt barn börja – får jag vara med?",
        answer: "Barnpassen är för 7–13 år, och på familjepassen tränar ni tillsammans.",
      },
      {
        _key: "q4",
        _type: "trialQuestion",
        question: "Är det för tjejer också?",
        answer: "Absolut – det finns tjejpass.",
      },
    ],
  },
  preview: {
    select: { title: "title", subtitle: "subtitle" },
    prepare({ title, subtitle }) {
      return { title: `Prova på – ${title || "Utan rubrik"}`, subtitle };
    },
  },
});
