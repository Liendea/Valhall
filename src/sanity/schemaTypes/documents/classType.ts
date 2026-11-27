import { defineField, defineType } from "sanity";

import { CLASS_LEVELS } from "../../lib/classLevels";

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
        list: [...CLASS_LEVELS],
      },
    }),
    defineField({
      name: "audience",
      title: "Målgrupp",
      description: "Kort, visas ovanför namnet i Hitta ditt pass. T.ex. 7–13 år eller 13 år och uppåt",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Beskrivning",
      description: "Visas på passets kort i Hitta ditt pass. Ett par meningar räcker.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Bild",
      description: "Riktig bild från passet. Utan bild visas kortet bara med text.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "sortOrder",
      title: "Ordning",
      description: "Styr ordningen i Hitta ditt pass. Lägst först.",
      type: "number",
    }),
  ],
  orderings: [
    {
      title: "Ordning",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "level", media: "image" },
  },
});
