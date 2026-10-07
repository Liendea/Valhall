import { defineArrayMember, defineField, defineType } from "sanity";

// Bildkarusell som redaktören kan lägga mellan sektionerna på startsidan
// eller som block i aboutSection. Valfritt antal bilder. Alla visas i samma
// format oavsett originalens mått — beskärningen görs på frontend
// (ImageCarousel.tsx) och utgår från hotspoten som sätts här.
export default defineType({
  name: "imageCarousel",
  title: "Bildkarusell",
  type: "object",
  fields: [
    defineField({
      name: "images",
      title: "Bilder",
      type: "array",
      description:
        "Alla bilder beskärs till samma format. Använd hotspot (redigera bilden) för att välja vad som ska synas.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Bildbeskrivning",
              type: "string",
              description:
                "Beskriv vad bilden visar. Läses upp av skärmläsare.",
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
      options: { layout: "grid" },
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: { images: "images", media: "images.0" },
    prepare({ images, media }) {
      const count = images?.length ?? 0;
      return {
        title: "Bildkarusell",
        subtitle: `${count} ${count === 1 ? "bild" : "bilder"}`,
        media,
      };
    },
  },
});
