import type { Option, SelectField } from 'payload'

/** Shared select options for any `tone` field (rendered via `toneClasses` in `src/lib/tones.ts`). */
export const toneOptions: Option[] = [
  { label: 'Blush', value: 'blush' },
  { label: 'Sand', value: 'sand' },
  { label: 'Coral', value: 'coral' },
  { label: 'Apricot', value: 'apricot' },
]

/** The `tone` select, shown to editors as "Colour". The stored field name stays `tone`. */
export const toneField = (defaultValue: string = 'blush'): SelectField => ({
  name: 'tone',
  type: 'select',
  label: 'Colour',
  required: true,
  defaultValue,
  options: toneOptions,
  admin: { description: 'Background colour of this item.' },
})
