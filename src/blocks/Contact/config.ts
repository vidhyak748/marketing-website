import { sectionHeading } from '@/fields/sectionHeading'

/**
 * Closing section. The phone number and email are NOT stored here: they come from the
 * `siteSettings` global so the whole site has one source for contact details.
 */
export const Contact = {
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: 'Contact', plural: 'Contact' },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      defaultValue: 'contact',
      admin: { description: 'In-page link target (the header nav links to "#contact"). Lowercase, no spaces.' },
    },
    sectionHeading,
    {
      name: 'labels',
      type: 'group',
      fields: [
        { name: 'phoneLabel', type: 'text', required: true, defaultValue: 'Phone' },
        { name: 'callAction', type: 'text', required: true, defaultValue: 'Call' },
        { name: 'copyPhoneAction', type: 'text', required: true, defaultValue: 'Copy number' },
        { name: 'emailLabel', type: 'text', required: true, defaultValue: 'Email' },
        { name: 'emailAction', type: 'text', required: true, defaultValue: 'Write an email' },
        { name: 'copyEmailAction', type: 'text', required: true, defaultValue: 'Copy email' },
        {
          name: 'copiedLabel',
          type: 'text',
          required: true,
          defaultValue: 'Copied',
          admin: { description: 'Shown on a copy button for two seconds after copying.' },
        },
      ],
    },
    {
      name: 'languages',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', required: true, defaultValue: 'Sessions in', admin: { description: 'Small label above the languages.' } },
        { name: 'value', type: 'text', required: true, admin: { description: 'e.g. "Malayalam & English".' } },
        { name: 'text', type: 'textarea' },
      ],
    },
  ],
}
