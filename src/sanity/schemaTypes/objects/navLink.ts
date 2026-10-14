import { defineField, defineType } from "sanity";

import { linkFields, linkPreview } from "./shared/linkFields";

// En länk i menyn eller footern. Används av navLinks och footerLinks i
// siteSettings. Namnet "navLink" är detsamma som när typen låg inline i
// siteSettings, så befintliga länkar fungerar utan migrering.
export default defineType({
  name: "navLink",
  title: "Länk",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    ...linkFields,
  ],
  preview: linkPreview,
});
