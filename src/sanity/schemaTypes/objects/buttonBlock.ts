import { defineArrayMember, defineField, defineType } from "sanity";

// En rad med knappar. Kan ligga direkt i pageBuilder eller som block i
// aboutSection.content. Varje knapp är en linkButton och kan alltså leda
// till en sektion, en sida eller en adress.
export default defineType({
  name: "buttonBlock",
  title: "Knappar",
  type: "object",
  fields: [
    defineField({
      name: "buttons",
      title: "Knappar",
      type: "array",
      of: [defineArrayMember({ type: "linkButton" })],
      validation: (Rule) => Rule.min(1).max(3),
    }),
  ],
  preview: {
    select: { buttons: "buttons" },
    prepare({ buttons }) {
      const labels = (buttons ?? [])
        .map((b: { label?: string }) => b.label)
        .filter(Boolean);
      return {
        title: "Knappar",
        subtitle: labels.join(" · ") || undefined,
      };
    },
  },
});
