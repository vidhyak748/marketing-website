import type { CollapsibleField } from 'payload'

/**
 * The in-page link target of a section, tucked into a collapsed "Advanced" panel because editors almost
 * never touch it. Collapsibles are presentational: the data stays a flat `anchor` string on the block.
 */
export const anchorField = (defaultValue: string, linkedFrom: string): CollapsibleField => ({
  type: 'collapsible',
  label: 'Advanced',
  admin: { initCollapsed: true },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      label: 'Section link name',
      defaultValue,
      admin: {
        description: `Lets the site link straight to this section (${linkedFrom}). Leave as it is unless the menu links change. Lowercase, no spaces.`,
      },
    },
  ],
})
