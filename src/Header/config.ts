import { link } from '@/fields/link'

/** `header` global. */
export const Header = {
  slug: 'header',
  access: { read: () => true },
  fields: [
    { name: 'brand', type: 'text', required: true, admin: { description: 'Name shown next to the leaf icon.' } },
    {
      name: 'navItems',
      type: 'array',
      fields: [link({ appearances: false })],
      maxRows: 6,
      admin: { initCollapsed: true },
    },
    link({ name: 'cta', appearances: false }),
  ],
}
