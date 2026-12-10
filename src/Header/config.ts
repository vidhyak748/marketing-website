import { link } from '@/fields/link'

/** `header` global. */
export const Header = {
  slug: 'header',
  access: { read: () => true },
  fields: [
    { name: 'brand', type: 'text', required: true, admin: { description: 'Brand name shown in the header, e.g. "Unfolding Within".' } },
    { name: 'byline', type: 'text', admin: { description: 'Small line under the brand name, e.g. "by Vidhya K".' } },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Logo mark shown before the brand name. Use a transparent image; it is shown as-is.' },
    },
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
