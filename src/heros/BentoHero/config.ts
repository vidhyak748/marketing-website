import type { Block } from 'payload'

import { rowLabelComponents } from '@/fields/rowLabel'
import { toneField } from '@/fields/tone'

export const ApproachTile: Block = {
  slug: 'approachTile',
  interfaceName: 'ApproachTileBlock',
  labels: { singular: 'Approach tile', plural: 'Approach tiles' },
  fields: [
    {
      name: 'tags',
      type: 'array',
      label: 'Small pills',
      maxRows: 3,
      admin: { initCollapsed: true, components: rowLabelComponents, description: 'Optional small outlined pills shown above the small label.' },
      fields: [{ name: 'tag', type: 'text', label: 'Pill text', required: true }],
    },
    { name: 'eyebrow', type: 'text', label: 'Small label', required: true },
    { name: 'title', type: 'text', label: 'Statement', required: true },
  ],
}

export const StatTile: Block = {
  slug: 'statTile',
  interfaceName: 'StatTileBlock',
  labels: { singular: 'Stat tile', plural: 'Stat tiles' },
  fields: [
    { name: 'value', type: 'text', label: 'Figure', required: true, admin: { description: 'e.g. "2" or "7 days". Shown as the fact title.' } },
    { name: 'label', type: 'text', label: 'Caption', required: true },
    toneField('coral'),
  ],
}

export const FeatureChip: Block = {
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
    { name: 'text', type: 'text', label: 'Extra line', admin: { description: 'Optional short line under the title. Leave empty for a title-only fact.' } },
  ],
}

export const QuoteTile: Block = {
  slug: 'quoteTile',
  interfaceName: 'QuoteTileBlock',
  labels: { singular: 'Quote tile', plural: 'Quote tiles' },
  fields: [
    { name: 'text', type: 'text', label: 'Quote', required: true, admin: { description: 'Shown under the approach statement.' } },
    toneField('blush'),
  ],
}
