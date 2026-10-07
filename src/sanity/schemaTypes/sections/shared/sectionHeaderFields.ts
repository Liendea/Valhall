import { defineField } from 'sanity'

// Delade fält som varje sektionstyp spreadar in.
// Sanity saknar schema-inheritance, så det här är mönstret för att slippa
// upprepa title/subtitle i varje sektionsfil.

export const sectionHeaderFields = [
  defineField({
    name: 'title',
    title: 'Section title',
    type: 'string',
    validation: (Rule) => Rule.required(),
  }),
  defineField({
    name: 'subtitle',
    title: 'Section subtitle',
    type: 'text',
    rows: 2,
  }),
  // Ankaret blir sektionens id på sidan (#om-klubben) och är det som
  // navLinks i siteSettings pekar på. Valfritt — en sektion utan ankare
  // går bara inte att länka till från menyn.
  defineField({
    name: 'anchor',
    title: 'Anchor (for menu links)',
    type: 'slug',
    description: 'Krävs bara om sektionen ska gå att länka till från menyn.',
    options: {
      source: (_doc, context) => (context.parent as { title?: string })?.title ?? '',
      // Unikheten kontrolleras på pageBuilder-arrayen i homePage — standard-
      // kontrollen jämför mellan dokument, inte mellan sektioner på samma sida.
      isUnique: () => true,
    },
  }),
]
