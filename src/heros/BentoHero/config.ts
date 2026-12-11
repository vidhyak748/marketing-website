import { toneOptions } from '@/fields/tone'

export const ApproachTile = {
  slug: 'approachTile',
  interfaceName: 'ApproachTileBlock',
  labels: { singular: 'Approach tile', plural: 'Approach tiles' },
  fields: [
    {
      name: 'tags',
      type: 'array',
      maxRows: 3,
      admin: { initCollapsed: true, description: 'Optional small outlined pills shown above the eyebrow.' },
      fields: [{ name: 'tag', type: 'text', required: true }],
    },
    { name: 'eyebrow', type: 'text', required: true },
    { name: 'title', type: 'text', required: true },
  ],
}

export const StatTile = {
  slug: 'statTile',
  interfaceName: 'StatTileBlock',
  labels: { singular: 'Stat tile', plural: 'Stat tiles' },
  fields: [
    { name: 'value', type: 'text', required: true, admin: { description: 'e.g. "2" or "7 days". Shown as the fact title.' } },
    { name: 'label', type: 'text', required: true },
    { name: 'tone', type: 'select', required: true, defaultValue: 'coral', options: toneOptions },
  ],
}

export const FeatureChip = {
  slug: 'featureChip',
  interfaceName: 'FeatureChipBlock',
  labels: { singular: 'Feature chip', plural: 'Feature chips' },
  fields: [
    {
      name: 'icon',
      type: 'select',
      required: true,
      defaultValue: 'flower',
      options: [
        { label: 'Flower', value: 'flower' },
        { label: 'Heart', value: 'heart' },
        { label: 'Languages', value: 'language' },
        { label: 'Calendar', value: 'calendar' },
        { label: 'Online sessions', value: 'online' },
        { label: 'One person', value: 'person' },
        { label: 'People', value: 'people' },
      ],
    },
    { name: 'title', type: 'text', required: true },
    { name: 'text', type: 'text', admin: { description: 'Optional short line under the title. Leave empty for a title-only fact.' } },
  ],
}

export const QuoteTile = {
  slug: 'quoteTile',
  interfaceName: 'QuoteTileBlock',
  labels: { singular: 'Quote tile', plural: 'Quote tiles' },
  fields: [
    { name: 'text', type: 'text', required: true, admin: { description: 'Shown under the approach statement.' } },
    { name: 'tone', type: 'select', required: true, defaultValue: 'blush', options: toneOptions },
  ],
}
