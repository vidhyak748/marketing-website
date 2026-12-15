import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { rowLabelComponents } from '@/fields/rowLabel'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'

/** `footer` global. */
export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true },
  admin: { group: 'Site settings' },
  hooks: { afterChange: [revalidateGlobal('footer')] },
  fields: [
    {
      name: 'illustration',
      type: 'upload',
      label: 'Illustration',
      relationTo: 'media',
      admin: { description: 'Optional decorative artwork above the quote (transparent image).' },
    },
    { name: 'quote', type: 'text', label: 'Closing quote', required: true, admin: { description: 'Closing line, shown in the serif italic.' } },
    {
      name: 'crisisNote',
      type: 'textarea',
      label: 'Emergency note',
      required: true,
      admin: { description: 'Plain text. If it contains the crisis phone number below, that number becomes a tel: link.' },
    },
    {
      name: 'crisisPhone',
      type: 'text',
      label: 'Emergency helpline number',
      admin: { description: 'Helpline number exactly as written in the note (e.g. "14416").' },
    },
    {
      name: 'copyright',
      type: 'text',
      label: 'Copyright line',
      required: true,
      admin: { description: 'Use {year} for the current year, e.g. "© {year} Name · Credentials".' },
    },
    {
      name: 'navItems',
      type: 'array',
      label: 'Footer links',
      fields: [link({ appearances: false })],
      maxRows: 6,
      admin: { initCollapsed: true, components: rowLabelComponents, description: 'The links shown in the footer.' },
    },
    {
      name: 'backToTopLabel',
      type: 'text',
      label: 'Back-to-top link',
      required: true,
      defaultValue: 'Back to top',
      admin: { description: 'Wording of the link that scrolls back to the top.' },
    },
  ],
}
