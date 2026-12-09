/** `siteSettings` global: the single source for contact details (phone, email) used across the site. */
export const SiteSettings = {
  slug: 'siteSettings',
  access: { read: () => true },
  fields: [
    {
      name: 'practitionerName',
      type: 'text',
      required: true,
      defaultValue: 'Aswathy',
      admin: { description: 'First name used in the appointment request message.' },
    },
    {
      name: 'whatsappNumber',
      type: 'text',
      admin: {
        description:
          'International format, digits only, no "+" (e.g. 919800000000). Leave empty to switch WhatsApp booking off: visitors can still copy their request.',
      },
    },
    {
      name: 'phone',
      type: 'text',
      admin: {
        description:
          'Shown as written and dialled with spaces removed, so include the country code (e.g. "+91 82472 21236"). Used by the Contact section.',
      },
    },
    {
      name: 'email',
      type: 'email',
      admin: { description: 'Used by the Contact section (write / copy actions).' },
    },
  ],
}
