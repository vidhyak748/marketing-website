import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { rowLabelComponents } from '@/fields/rowLabel'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'

/** `header` global. */
export const Header: GlobalConfig = {
  slug: 'header',
  access: { read: () => true },
  admin: { group: 'Site settings' },
  hooks: { afterChange: [revalidateGlobal('header')] },
  fields: [
    { name: 'brand', type: 'text', label: 'Brand name', required: true, admin: { description: 'Brand name shown in the header, e.g. "Unfolding Within".' } },
    { name: 'byline', type: 'text', label: 'Tagline', admin: { description: 'Small line under the brand name, e.g. "by Vidhya K".' } },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Logo mark shown before the brand name. Use a transparent image; it is shown as-is.' },
    },
    {
      name: 'navItems',
      type: 'array',
      label: 'Menu links',
      fields: [link({ appearances: false })],
      maxRows: 6,
      admin: { initCollapsed: true, components: rowLabelComponents, description: 'The links shown in the top menu.' },
    },
    { ...link({ name: 'cta', appearances: false }), label: 'Call-to-action button', admin: { hideGutter: true, description: 'The highlighted button at the end of the menu.' } },
  ],
}
