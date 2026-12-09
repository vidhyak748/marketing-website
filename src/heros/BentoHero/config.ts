const toneOptions = [
  { label: 'Blush', value: 'blush' },
  { label: 'Sand', value: 'sand' },
  { label: 'Coral', value: 'coral' },
  { label: 'Apricot', value: 'apricot' },
]

export const ApproachTile = {
  slug: 'approachTile',
  interfaceName: 'ApproachTileBlock',
  labels: { singular: 'Approach tile', plural: 'Approach tiles' },
  fields: [
    {
      name: 'tags',
      type: 'array',
      maxRows: 3,
      admin: { initCollapsed: true, description: 'First tag is outlined, the rest are filled.' },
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
    { name: 'value', type: 'text', required: true, admin: { description: 'e.g. "2" or "7 days".' } },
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
      ],
    },
    { name: 'title', type: 'text', required: true },
    { name: 'text', type: 'text', required: true },
  ],
}

export const QuoteTile = {
  slug: 'quoteTile',
  interfaceName: 'QuoteTileBlock',
  labels: { singular: 'Quote tile', plural: 'Quote tiles' },
  fields: [
    { name: 'text', type: 'text', required: true, admin: { description: 'Rendered in the serif italic font.' } },
    { name: 'tone', type: 'select', required: true, defaultValue: 'blush', options: toneOptions },
  ],
}
