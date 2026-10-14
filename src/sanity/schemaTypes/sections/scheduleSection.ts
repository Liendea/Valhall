import { defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// Innehåller bara rubrik. Själva schemat ligger i singletonen
// `weeklySchedule` och hämtas in via homePageQuery — det finns alltid
// exakt ett schema, så det finns inget att välja per sektion.

export default defineType({
  name: "scheduleSection",
  title: "Schedule Section",
  type: "object",
  fields: [...sectionHeaderFields],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return { title: `Sektion - ${title || "untitled"}` };
    },
  },
});
