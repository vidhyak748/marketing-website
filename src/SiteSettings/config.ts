import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidateGlobal'

/** `siteSettings` global: the single source for contact details (phone, email) used across the site. */
export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  access: { read: () => true },
  admin: { group: 'Site settings' },
  hooks: { afterChange: [revalidateGlobal('siteSettings')] },
  fields: [
    {
      name: 'practitionerName',
      type: 'text',
      label: 'First name for messages',
      required: true,
      defaultValue: 'Vidhya',
      admin: { description: 'First name used in the appointment request message.' },
    },
    {
      name: 'whatsappNumber',
      type: 'text',
      label: 'WhatsApp number',
      admin: {
        description:
          'International format, digits only, no "+" (e.g. 919800000000). Leave empty to switch WhatsApp booking off: visitors can still copy their request.',
      },
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone number',
      admin: {
        description:
          'Shown as written and dialled with spaces removed, so include the country code (e.g. "+91 89210 09325"). Used by the Contact section.',
      },
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email address',
      admin: { description: 'Used by the Contact section (write / copy actions).' },
    },
  ],
}
