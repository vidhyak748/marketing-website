/** `siteSettings` global. Contact details beyond these two are added when the site needs them. */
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
  ],
}
