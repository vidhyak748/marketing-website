import { link } from '@/fields/link'

/** `footer` global. */
export const Footer = {
  slug: 'footer',
  access: { read: () => true },
  fields: [
    {
      name: 'illustration',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional decorative artwork above the quote (transparent image).' },
    },
    { name: 'quote', type: 'text', required: true, admin: { description: 'Closing line, shown in the serif italic.' } },
    {
      name: 'crisisNote',
      type: 'textarea',
      required: true,
      admin: { description: 'Plain text. If it contains the crisis phone number below, that number becomes a tel: link.' },
    },
    {
      name: 'crisisPhone',
      type: 'text',
      admin: { description: 'Helpline number exactly as written in the note (e.g. "14416").' },
    },
    {
      name: 'copyright',
      type: 'text',
      required: true,
      admin: { description: 'Use {year} for the current year, e.g. "© {year} Name · Credentials".' },
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [link({ appearances: false })],
      maxRows: 6,
      admin: { initCollapsed: true },
    },
    { name: 'backToTopLabel', type: 'text', required: true, defaultValue: 'Back to top' },
  ],
}
