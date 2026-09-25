import { defineArrayMember, defineField, defineType } from 'sanity'

import { sectionHeaderFields } from './shared/sectionHeaderFields'

export default defineType({
  name: 'scheduleSection',
  title: 'Schedule Section',
  type: 'object',
  fields: [
    ...sectionHeaderFields,
    defineField({
      name: 'classes',
      title: 'Classes',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'scheduleClass' }] })],
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare({ title }) {
      return { title: `Schedule: ${title || 'untitled'}` }
    },
  },
})
