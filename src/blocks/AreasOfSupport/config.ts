import type { Block } from 'payload'

import { anchorField } from '@/fields/anchor'
import { link } from '@/fields/link'
import { rowLabelComponents } from '@/fields/rowLabel'
import { sectionHeading } from '@/fields/sectionHeading'
import { toneField } from '@/fields/tone'

/** Stable `icon` select values; the component maps each to a hugeicons export. */
export const areaIconOptions = [
  { label: 'Anxiety (brain)', value: 'anxiety' },
  { label: 'Mood (sun and cloud)', value: 'mood' },
  { label: 'Relationships (people)', value: 'relationship' },
  { label: 'Confidence (star)', value: 'confidence' },
  { label: 'Behaviour (puzzle)', value: 'behaviour' },
  { label: 'Adolescent (person)', value: 'adolescent' },
  { label: 'Life transition (route)', value: 'transition' },
  { label: 'Growth (plant)', value: 'growth' },
]

export const AreasOfSupport: Block = {
  slug: 'areasOfSupport',
  interfaceName: 'AreasOfSupportBlock',
  labels: { singular: 'Areas of Support', plural: 'Areas of Support' },
  fields: [
    anchorField('support', 'the menu links to "#support"'),
    sectionHeading,
    {
      name: 'items',
      label: 'Areas',
      type: 'array',
      minRows: 1,
      required: true,
      admin: {
        initCollapsed: true,
        components: rowLabelComponents,
        description:
          'Numbered 01, 02... automatically. Nine items fill the grid evenly with the call-to-action cell. These titles also become the "Main concern" choices in the appointment form.',
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'icon', type: 'select', required: true, defaultValue: 'growth', options: areaIconOptions },
        toneField('blush'),
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Call-to-action cell',
      admin: { description: 'Optional dark cell at the end of the grid.' },
      fields: [{ name: 'text', type: 'text', label: 'Text' }, link({ appearances: false })],
    },
  ],
}
