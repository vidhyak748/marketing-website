import type { GroupField } from 'payload'

import { linkGroup } from '@/fields/link'
import { rowLabelComponents } from '@/fields/rowLabel'
import { sectionHeading } from '@/fields/sectionHeading'
import { ApproachTile, FeatureChip, QuoteTile, StatTile } from '@/heros/BentoHero/config'

const notNone = (_data: unknown, siblingData: { type?: string } | undefined) => siblingData?.type !== 'none'

/** `hero` group field for the `pages` collection (rendered by `RenderHero`). */
export const hero: GroupField = {
  name: 'hero',
  type: 'group',
  label: false,
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'bento',
      label: 'Hero style',
      admin: { description: 'Choose "None" to hide the hero on this page.' },
      required: true,
      options: [
        { label: 'None', value: 'none' },
        { label: 'Bento', value: 'bento' },
      ],
    },
    {
      name: 'badge',
      type: 'text',
      label: 'Badge',
      admin: { condition: notNone, description: 'Small pill above the heading, e.g. practitioner name and credentials.' },
    },
    // Hidden (so its required fields are not validated) when the hero type is `none`.
    { ...sectionHeading, admin: { ...sectionHeading.admin, condition: notNone } },
    linkGroup({ appearances: ['default', 'outline'], overrides: { maxRows: 2, admin: { initCollapsed: true, condition: notNone } } }),
    {
      name: 'ornaments',
      type: 'array',
      label: 'Decorative artwork',
      maxRows: 5,
      admin: {
        initCollapsed: true,
        components: rowLabelComponents,
        condition: notNone,
        description: 'Decorative art (transparent images): small symbols around the heading, and art rooted on the bottom edge either side of the closing statement ("Base" placements; use different art left and right).',
      },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Image', required: true },
        {
          name: 'placement',
          type: 'select',
          label: 'Where it appears',
          required: true,
          defaultValue: 'left',
          options: [
            { label: 'Left of heading', value: 'left' },
            { label: 'Top right', value: 'topRight' },
            { label: 'Bottom right', value: 'bottomRight' },
            { label: 'Base left (grows from the bottom edge)', value: 'baseLeft' },
            { label: 'Base right (sits on the bottom edge)', value: 'baseRight' },
          ],
        },
      ],
    },
    {
      name: 'tiles',
      type: 'blocks',
      label: 'Information tiles',
      blocks: [ApproachTile, StatTile, FeatureChip, QuoteTile],
      admin: { initCollapsed: true, condition: notNone },
    },
  ],
}
