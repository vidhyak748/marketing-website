import { sectionHeading } from '@/fields/sectionHeading'
import { toneOptions } from '@/fields/tone'

/** Stable `icon` select values; the component maps each to a hugeicons export. */
export const serviceIconOptions = [
  { label: 'Counselling (chat)', value: 'counselling' },
  { label: 'Support (heart)', value: 'support' },
  { label: 'CBT and mindfulness (brain)', value: 'cbt' },
  { label: 'Child and adolescent (baby)', value: 'child' },
  { label: 'Parent (people)', value: 'parent' },
  { label: 'Behaviour (target)', value: 'behaviour' },
]

export const Services = {
  slug: 'services',
  interfaceName: 'ServicesBlock',
  labels: { singular: 'Services', plural: 'Services' },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      defaultValue: 'services',
      admin: { description: 'In-page link target ("#services"). Lowercase, no spaces.' },
    },
    sectionHeading,
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Decorative abstract artwork shown behind the cards (centred, on a near-white background so it blends into the section). Optional.',
      },
    },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      admin: { initCollapsed: true, description: 'Six items fill the 3 x 2 grid evenly.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
        { name: 'icon', type: 'select', required: true, defaultValue: 'counselling', options: serviceIconOptions },
        { name: 'tone', type: 'select', required: true, defaultValue: 'blush', options: toneOptions },
        {
          name: 'featured',
          type: 'checkbox',
          defaultValue: false,
          admin: { description: 'Highlights the card with a warmer tint and shows the label in its top row.' },
        },
        {
          name: 'featuredLabel',
          type: 'text',
          admin: {
            description: 'Short label, e.g. "Core approach".',
            condition: (_data: unknown, siblingData: { featured?: boolean } | undefined) => Boolean(siblingData?.featured),
          },
        },
      ],
    },
  ],
}
