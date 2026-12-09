import { sectionHeading } from '@/fields/sectionHeading'

export const GettingStarted = {
  slug: 'gettingStarted',
  interfaceName: 'GettingStartedBlock',
  labels: { singular: 'Getting Started', plural: 'Getting Started' },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      admin: { description: 'Optional in-page link target. Lowercase, no spaces. Leave empty for none.' },
    },
    sectionHeading,
    {
      name: 'steps',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      admin: { initCollapsed: true, description: 'Shown in order as a timeline (no visible numbers). Three fit best.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
}
