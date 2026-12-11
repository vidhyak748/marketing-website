import { linkGroup } from '@/fields/link'
import { sectionHeading } from '@/fields/sectionHeading'
import { ApproachTile, FeatureChip, QuoteTile, StatTile } from '@/heros/BentoHero/config'

const notNone = (_data: unknown, siblingData: { type?: string } | undefined) => siblingData?.type !== 'none'

/** `hero` group field for the `pages` collection (rendered by `RenderHero`). */
export const hero = {
  name: 'hero',
  type: 'group',
  label: false,
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'bento',
      label: 'Type',
      required: true,
      options: [
        { label: 'None', value: 'none' },
        { label: 'Bento', value: 'bento' },
      ],
    },
    {
      name: 'badge',
      type: 'text',
      admin: { condition: notNone, description: 'Small pill above the heading, e.g. practitioner name and credentials.' },
    },
    // Hidden (so its required fields are not validated) when the hero type is `none`.
    { ...sectionHeading, admin: { condition: notNone } },
    linkGroup({ appearances: ['default', 'outline'], overrides: { maxRows: 2, admin: { initCollapsed: true, condition: notNone } } }),
    {
      name: 'ornaments',
      type: 'array',
      maxRows: 5,
      admin: {
        initCollapsed: true,
        condition: notNone,
        description: 'Decorative art (transparent images): small symbols around the heading, and art rooted on the bottom edge either side of the closing statement ("Base" placements; use different art left and right).',
      },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        {
          name: 'placement',
          type: 'select',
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
      blocks: [ApproachTile, StatTile, FeatureChip, QuoteTile],
      admin: { initCollapsed: true, condition: notNone },
    },
  ],
}
