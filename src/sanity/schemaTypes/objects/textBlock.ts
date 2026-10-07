// objects/textBlock.ts
import { defineField, defineType } from "sanity";

import { richTextBlock } from "./shared/richTextBlock";

export default defineType({
  name: "textBlock",
  title: "Text block",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Text",
      type: "array",
      of: [richTextBlock],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: { select: { title: "title" } },
});
