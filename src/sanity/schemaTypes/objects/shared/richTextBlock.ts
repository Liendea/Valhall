import { defineArrayMember, defineField } from "sanity";

import { SectionAnchorInput } from "../../../components/SectionAnchorInput";

// Gemensam textredigerare för textBlock och accordionItem — medvetet snäv
// (stycke, punktlista, fet, länkar) så att redaktören inte kan formge fritt.
// Ändras något här måste RichText.tsx på frontend kunna rendera det.
//
// Två sorters länkar:
//  - sectionLink: väljer en sektion på startsidan ur en lista (kan inte bli fel)
//  - link: fri adress — extern (https://…), mejl/telefon eller en sida på
//    sajten skriven som sökväg (/varukorg)
export const richTextBlock = defineArrayMember({
  type: "block",
  styles: [{ title: "Normal", value: "normal" }],
  lists: [{ title: "Punktlista", value: "bullet" }],
  marks: {
    decorators: [{ title: "Fet", value: "strong" }],
    annotations: [
      {
        name: "sectionLink",
        title: "Länk till sektion",
        type: "object",
        fields: [
          defineField({
            name: "target",
            title: "Sektion",
            type: "string",
            components: { input: SectionAnchorInput },
            validation: (Rule) => Rule.required(),
          }),
        ],
      },
      {
        name: "link",
        title: "Länk till sida eller webbadress",
        type: "object",
        fields: [
          defineField({
            name: "href",
            title: "Adress",
            type: "url",
            description:
              'Extern adress (https://…) eller en sida på sajten som sökväg, t.ex. "/varukorg".',
            validation: (Rule) =>
              Rule.required().uri({
                allowRelative: true,
                scheme: ["http", "https", "mailto", "tel"],
              }),
          }),
        ],
      },
    ],
  },
});
