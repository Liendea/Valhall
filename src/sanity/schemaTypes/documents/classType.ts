import { defineField, defineType } from "sanity";

// "Vad" — själva träningsformen. Skapas en gång och återanvänds i schemat,
// så namnet stavas likadant överallt och kan ändras på ett ställe.
export default defineType({
  name: "classType",
  title: "Träningspass",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Namn",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "level",
      title: "Nivå",
      type: "string",
      options: {
        list: ["Alla", "Nybörjare", "Fortsättning", "Barn", "Elit", "Sparring"],
      },
    }),
    defineField({
      name: "description",
      title: "Beskrivning",
      type: "text",
      rows: 3,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "level" },
  },
});
