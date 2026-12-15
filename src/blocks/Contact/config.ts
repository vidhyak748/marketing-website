import type { Block } from 'payload'

import { anchorField } from '@/fields/anchor'
import { sectionHeading } from '@/fields/sectionHeading'

/**
 * Closing section. The phone number and email are NOT stored here: they come from the
 * `siteSettings` global so the whole site has one source for contact details.
 */
export const Contact: Block = {
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: 'Contact', plural: 'Contact' },
  fields: [
    anchorField('contact', 'the menu links to "#contact"'),
    sectionHeading,
    {
      type: 'collapsible',
      label: 'Button wording (advanced)',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'labels',
          type: 'group',
          label: 'Button and label wording',
          admin: {
            description:
              'The small words on the contact cards. New sections come pre-filled; you rarely need to change these.',
          },
          fields: [
            { name: 'phoneLabel', type: 'text', label: 'Phone card title', required: true, defaultValue: 'Phone' },
            { name: 'callAction', type: 'text', label: 'Call button', required: true, defaultValue: 'Call' },
            { name: 'copyPhoneAction', type: 'text', label: 'Copy phone button', required: true, defaultValue: 'Copy number' },
            { name: 'emailLabel', type: 'text', label: 'Email card title', required: true, defaultValue: 'Email' },
            { name: 'emailAction', type: 'text', label: 'Write email button', required: true, defaultValue: 'Write an email' },
            { name: 'copyEmailAction', type: 'text', label: 'Copy email button', required: true, defaultValue: 'Copy email' },
            {
              name: 'copiedLabel',
              type: 'text',
              label: 'After copying',
              required: true,
              defaultValue: 'Copied',
              admin: { description: 'Shown on a copy button for two seconds after copying.' },
            },
          ],
        },
      ],
    },
  ],
}
