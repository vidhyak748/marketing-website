import type { ArrayField, Field, GroupField } from 'payload'

import { rowLabelComponents } from './rowLabel'

type Appearance = 'default' | 'outline'

type LinkOptions = {
  /** Group field name. Use `cta` etc. for single links; arrays keep `link`. */
  name?: string
  /** Pass `false` for plain links (nav items) with no button appearance. */
  appearances?: Appearance[] | false
  disableLabel?: boolean
}

const appearanceOptions: Record<Appearance, { label: string; value: Appearance }> = {
  default: { label: 'Default', value: 'default' },
  outline: { label: 'Outline', value: 'outline' },
}

const isType = (value: string) => (_data: unknown, siblingData: { type?: string } | undefined) =>
  siblingData?.type === value

/** Mirrors the Payload website template's `link` field factory (plain-object form). */
export const link = ({
  name = 'link',
  appearances = ['default', 'outline'],
  disableLabel = false,
}: LinkOptions = {}): GroupField => ({
  name,
  type: 'group',
  // Two shapes (with / without `appearance`) must not share one interface name.
  interfaceName: appearances ? 'LinkField' : 'PlainLinkField',
  admin: { hideGutter: true },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'radio',
          label: 'Link to',
          options: [
            { label: 'Internal link', value: 'reference' },
            { label: 'Custom URL', value: 'custom' },
          ],
          defaultValue: 'reference',
          admin: { layout: 'horizontal', width: '50%' },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Open in new tab',
          admin: { style: { alignSelf: 'flex-end' }, width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'reference',
          type: 'relationship',
          label: 'Page to link to',
          relationTo: ['pages'],
          required: true,
          maxDepth: 1,
          admin: { condition: isType('reference'), width: '50%' },
        },
        {
          name: 'url',
          type: 'text',
          label: 'Custom URL',
          required: true,
          admin: {
            condition: isType('custom'),
            width: '50%',
            description: 'Anchors (#appointment), tel:, mailto: and https://wa.me/... are all custom URLs.',
          },
        },
        ...(disableLabel
          ? []
          : [{ name: 'label', type: 'text', label: 'Label', required: true, admin: { width: '50%' } } satisfies Field]),
      ],
    },
    ...(appearances
      ? [
          {
            name: 'appearance',
            type: 'select',
            label: 'Button style',
            defaultValue: 'default',
            options: appearances.map((appearance) => appearanceOptions[appearance]),
            admin: { description: 'Filled for the main action, outline for a quieter one.' },
          } satisfies Field,
        ]
      : []),
  ],
})

/** Array of links (template's `linkGroup`). */
export const linkGroup = ({
  appearances,
  overrides = {},
}: { appearances?: Appearance[] | false; overrides?: Partial<ArrayField> } = {}): ArrayField => ({
  name: 'links',
  type: 'array',
  label: 'Buttons',
  fields: [link({ appearances })],
  ...overrides,
  admin: {
    initCollapsed: true,
    components: rowLabelComponents,
    ...overrides.admin,
  },
})
