import type { StatTileBlock } from '@/payload-types'

/** Value of every `tone` select field (see `toneOptions`). */
export type Tone = StatTileBlock['tone']

/** Tone select value -> surface token class. Full literal class names so Tailwind can see them. */
export const toneClasses: Record<Tone, string> = {
  blush: 'bg-blush',
  sand: 'bg-sand',
  coral: 'bg-coral',
  apricot: 'bg-apricot',
}
