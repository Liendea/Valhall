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
]
