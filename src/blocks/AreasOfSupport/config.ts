import { sectionHeading } from '@/fields/sectionHeading'
import { link } from '@/fields/link'
import { toneOptions } from '@/fields/tone'

/** Stable `icon` select values; the component maps each to a hugeicons export. */
export const areaIconOptions = [
  { label: 'Anxiety (brain)', value: 'anxiety' },
  { label: 'Mood (sun and cloud)', value: 'mood' },
  { label: 'Relationships (people)', value: 'relationship' },
  { label: 'Confidence (star)', value: 'confidence' },
  { label: 'Anger (flame)', value: 'anger' },
  { label: 'Behaviour (puzzle)', value: 'behaviour' },
  { label: 'Child (baby)', value: 'child' },
  { label: 'Learning (book)', value: 'learning' },
  { label: 'Growth (plant)', value: 'growth' },
]

export const AreasOfSupport = {
  slug: 'areasOfSupport',
  interfaceName: 'AreasOfSupportBlock',
  labels: { singular: 'Areas of Support', plural: 'Areas of Support' },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      defaultValue: 'support',
      admin: { description: 'In-page link target (the header nav links to "#support"). Lowercase, no spaces.' },
    },
    sectionHeading,
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      admin: {
        initCollapsed: true,
        description: 'Numbered 01, 02... automatically. Nine items fill the grid evenly with the call-to-action cell.',
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'icon', type: 'select', required: true, defaultValue: 'growth', options: areaIconOptions },
        { name: 'tone', type: 'select', required: true, defaultValue: 'blush', options: toneOptions },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      admin: { description: 'Optional dark cell at the end of the grid.' },
      fields: [{ name: 'text', type: 'text' }, link({ appearances: false })],
    },
  ],
}
