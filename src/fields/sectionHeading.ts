import type { GroupField } from 'payload'

export const sectionHeading: GroupField = {
  name: 'heading',
  type: 'group',
  label: 'Heading',
  interfaceName: 'SectionHeading',
  admin: {
    description:
      'The heading is built from three parts, e.g. start "A calm," + highlighted "personal space" + end "to talk things through" reads "A calm, personal space to talk things through". Spaces between the parts are added for you.',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Small label above',
      admin: { description: 'Optional short italic line above the heading.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'before', type: 'text', label: 'Heading start', required: true, admin: { width: '33%' } },
        {
          name: 'emphasis',
          type: 'text',
          label: 'Highlighted words (italic)',
          required: true,
          admin: { width: '33%', description: 'Shown in the elegant italic font.' },
        },
        { name: 'after', type: 'text', label: 'Heading end', admin: { width: '33%', description: 'Optional.' } },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description (under the heading)',
      admin: { description: 'Optional short paragraph.' },
    },
  ],
}
