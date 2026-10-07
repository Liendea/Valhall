import { defineField, defineType } from "sanity";

import { SectionAnchorInput } from "../../components/SectionAnchorInput";

// En knapp som leder någonstans: till en sektion på startsidan eller till en
// adress (extern sida, eller en sida på sajten som sökväg). Används av
// heroButtons på homePage.
export default defineType({
  name: "linkButton",
  title: "Knapp",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Knapptext",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "variant",
      title: "Utseende",
      type: "string",
      options: {
        list: [
          { title: "Primary", value: "primary" },
          { title: "Simple", value: "simple" },
        ],
        layout: "radio",
      },
      initialValue: "primary",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "linkType",
      title: "Leder till",
      type: "string",
      options: {
        list: [
          { title: "Sektion på startsidan", value: "section" },
          { title: "Webbadress", value: "url" },
        ],
        layout: "radio",
      },
      initialValue: "section",
      validation: (Rule) => Rule.required(),
    }),
    // Bara fältet som hör till vald länktyp visas och krävs.
    defineField({
      name: "target",
      title: "Sektion",
      type: "string",
      components: { input: SectionAnchorInput },
      hidden: ({ parent }) => parent?.linkType !== "section",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const type = (context.parent as { linkType?: string })?.linkType;
          return type !== "section" || value ? true : "Välj en sektion";
        }),
    }),
    defineField({
      name: "href",
      title: "Adress",
      type: "url",
      description:
        'Extern adress (https://…) eller en sida på sajten som sökväg, t.ex. "/varukorg".',
      hidden: ({ parent }) => parent?.linkType !== "url",
      validation: (Rule) =>
        Rule.uri({
          allowRelative: true,
          scheme: ["http", "https", "mailto", "tel"],
        }).custom((value, context) => {
          const type = (context.parent as { linkType?: string })?.linkType;
          return type !== "url" || value ? true : "Ange en adress";
        }),
    }),
  ],
  preview: {
    select: {
      title: "label",
      linkType: "linkType",
      target: "target",
      href: "href",
    },
    prepare({ title, linkType, target, href }) {
      return {
        title,
        subtitle: linkType === "url" ? href : target ? `#${target}` : undefined,
      };
    },
  },
});
