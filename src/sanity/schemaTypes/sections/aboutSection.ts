import { defineArrayMember, defineField, defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// "Om föreningen": numrerade punkter till höger och en bild till vänster som
// byter när en punkt väljs (accordion med bild inuti på mobil). Fast layout,
// så redaktören fyller i punkter och en knapp i stället för att kombinera
// fria block som designen inte är byggd för.

export default defineType({
  name: "aboutSection",
  title: "About Section",
  type: "object",
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: "items",
      title: "Punkter",
      type: "array",
      of: [defineArrayMember({ type: "aboutItem" })],
      validation: (Rule) => Rule.max(8),
    }),
    defineField({
      name: "cta",
      title: "Knapp",
      description: "Visas under punkterna, t.ex. Bli medlem. Valfri.",
      type: "linkButton",
    }),
  ],
  preview: {
    select: { title: "title", items: "items" },
    prepare({ title, items }) {
      const count = items?.length ?? 0;
      return {
        title: `Sektion - ${title || "untitled"}`,
        subtitle: `${count} ${count === 1 ? "punkt" : "punkter"}`,
      };
    },
  },
});
