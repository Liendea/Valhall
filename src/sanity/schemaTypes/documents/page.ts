import { defineField, defineType } from "sanity";

import { pageBuilderField } from "../sections/shared/pageBuilderField";

// Fristående sidor (integritetspolicy, villkor, …) byggda av samma
// sektioner som startsidan. Renderas av app/(site)/[slug]/page.tsx på /slug.
//
// Sidor som behöver egen logik (betalning, shop) byggs som egna routes i
// koden i stället. Deras adresser är reserverade här så att en Studio-sida
// inte kan krocka med dem.
const RESERVED_SLUGS = ["studio", "api", "betala", "varukorg", "shop"];

export default defineType({
  name: "page",
  title: "Sida",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Rubrik",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Adress",
      type: "slug",
      description:
        "Sidans adress, t.ex. integritetspolicy → valhallkampcenter.se/integritetspolicy",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) =>
        Rule.required().custom((slug) =>
          slug?.current && RESERVED_SLUGS.includes(slug.current)
            ? `"${slug.current}" används redan av sajten, välj en annan adress`
            : true,
        ),
    }),
    pageBuilderField,
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare: ({ title, slug }) => ({
      title,
      subtitle: slug ? `/${slug}` : undefined,
    }),
  },
});
