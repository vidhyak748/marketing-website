import type { Block } from 'payload'

import { anchorField } from '@/fields/anchor'
import { rowLabelComponents } from '@/fields/rowLabel'
import { sectionHeading } from '@/fields/sectionHeading'
import { toneField } from '@/fields/tone'

/** Stable `icon` select values; the component maps each to a hugeicons export. */
export const serviceIconOptions = [
  { label: 'Counselling (chat)', value: 'counselling' },
  { label: 'Support (heart)', value: 'support' },
  { label: 'Adolescent (person)', value: 'adolescent' },
  { label: 'Growth (plant)', value: 'growth' },
  { label: 'Behaviour (target)', value: 'behaviour' },
]

export const Services: Block = {
  slug: 'services',
  interfaceName: 'ServicesBlock',
  labels: { singular: 'Services', plural: 'Services' },
  fields: [
    anchorField('services', 'the menu links to "#services"'),
    sectionHeading,
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Background artwork',
      admin: {
        description:
          'Decorative abstract artwork shown behind the cards (centred, on a near-white background so it blends into the section). Optional.',
      },
    },
    {
      name: 'items',
      type: 'array',
      label: 'Services',
      minRows: 1,
      required: true,
      admin: { initCollapsed: true, components: rowLabelComponents, description: 'Six items fill the 3 x 2 grid evenly.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'icon', type: 'select', required: true, defaultValue: 'counselling', options: serviceIconOptions },
        toneField('blush'),
        {
          name: 'featured',
          type: 'checkbox',
          label: 'Highlight this card',
          defaultValue: false,
          admin: { description: 'Gives the card a warmer tint and shows a small label in its top row.' },
        },
        {
          name: 'featuredLabel',
          type: 'text',
          label: 'Highlight label',
          admin: {
            description: 'Short label, e.g. "Core approach".',
            condition: (_data: unknown, siblingData: { featured?: boolean } | undefined) => Boolean(siblingData?.featured),
          },
        },
      ],
    },
  ],
}
