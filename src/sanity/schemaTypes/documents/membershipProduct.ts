import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'membershipProduct',
  title: 'Membership Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (SEK)',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({
      name: 'billingPeriod',
      title: 'Billing period',
      type: 'string',
      options: { list: ['one-time', 'monthly', 'yearly'] },
    }),
    defineField({
      name: 'memberType',
      title: 'Medlemstyp',
      type: 'string',
      description:
        'Avgör vilket val i medlemsformuläret produkten hör till. Lämna tomt för produkter som inte ska kunna köpas där.',
      options: {
        list: [
          { title: 'Vuxen (18+ år)', value: 'adult' },
          { title: 'Ungdom (12–17 år)', value: 'youth' },
          { title: 'Barn (under 12 år)', value: 'child' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
      description: 'Styr ordningen i prislistan',
    }),
  ],
  orderings: [
    {
      title: 'Sort order',
      name: 'sortOrderAsc',
      by: [{ field: 'sortOrder', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'price' },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? `${subtitle} kr` : undefined,
      }
    },
  },
})
