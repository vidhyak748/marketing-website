import type { Tone } from '@/payload-types'

/** Tone select value -> surface token class. Full literal class names so Tailwind can see them. */
export const toneClasses: Record<Tone, string> = {
  blush: 'bg-blush',
  sand: 'bg-sand',
  coral: 'bg-coral',
  apricot: 'bg-apricot',
}
