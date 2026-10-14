import { defineField } from "sanity";

import { SectionAnchorInput } from "../../../components/SectionAnchorInput";

// Gemensamma fält för allt som "leder någonstans" (navLink, linkButton).
// Redaktören väljer typ, och bara fältet som hör till typen visas och krävs.
//
//  - section: en sektion på startsidan (blir /#ankare)
//  - page:    en sida skapad i Studio (blir /slug)
//  - url:     fri adress — extern (https://…) eller en sida som byggs i
//             kod, t.ex. /betala eller /shop
//
// Själva URL:en räknas ut i GROQ (se linkHref i queries.ts), så frontend
// får alltid en färdig `href`.

type Parent = { linkType?: string } | undefined;

// Äldre länkar sparades innan linkType fanns och hade bara `target`.
// De räknas som sektionslänkar.
const typeOf = (parent: unknown) => (parent as Parent)?.linkType ?? "section";

const requiredFor = (type: string, message: string) => (value: unknown, context: { parent?: unknown }) =>
  typeOf(context.parent) !== type || value ? true : message;

export const linkFields = [
  defineField({
    name: "linkType",
    title: "Leder till",
    type: "string",
    options: {
      list: [
        { title: "Sektion på startsidan", value: "section" },
        { title: "Sida", value: "page" },
        { title: "Webbadress", value: "url" },
      ],
      layout: "radio",
    },
    initialValue: "section",
  }),
  defineField({
    name: "target",
    title: "Sektion",
    type: "string",
    components: { input: SectionAnchorInput },
    hidden: ({ parent }) => typeOf(parent) !== "section",
    validation: (Rule) => Rule.custom(requiredFor("section", "Välj en sektion")),
  }),
  defineField({
    name: "page",
    title: "Sida",
    type: "reference",
    to: [{ type: "page" }],
    hidden: ({ parent }) => typeOf(parent) !== "page",
    validation: (Rule) => Rule.custom(requiredFor("page", "Välj en sida")),
  }),
  defineField({
    name: "href",
    title: "Adress",
    type: "url",
    description:
      'Extern adress (https://…) eller en sida på sajten som sökväg, t.ex. "/betala".',
    hidden: ({ parent }) => typeOf(parent) !== "url",
    validation: (Rule) =>
      Rule.uri({
        allowRelative: true,
        scheme: ["http", "https", "mailto", "tel"],
      }).custom(requiredFor("url", "Ange en adress")),
  }),
];

// Förhandsvisning i listor: visar vart länken leder.
export const linkPreview = {
  select: {
    title: "label",
    linkType: "linkType",
    target: "target",
    href: "href",
    pageSlug: "page.slug.current",
  },
  prepare({
    title,
    linkType,
    target,
    href,
    pageSlug,
  }: {
    title?: string;
    linkType?: string;
    target?: string;
    href?: string;
    pageSlug?: string;
  }) {
    const subtitle =
      linkType === "page"
        ? pageSlug && `/${pageSlug}`
        : linkType === "url"
          ? href
          : target && `#${target}`;
    return { title, subtitle: subtitle || undefined };
  },
};
