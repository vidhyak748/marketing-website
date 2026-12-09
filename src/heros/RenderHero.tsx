import type { ComponentType } from 'react'

import { BentoHero } from '@/heros/BentoHero'
import type { Page } from '@/payload-types'

const heroes: Partial<Record<Page['hero']['type'], ComponentType<Page['hero']>>> = {
  bento: BentoHero,
}

export function RenderHero(props: Page['hero']) {
  const Hero = heroes[props.type]
  return Hero ? <Hero {...props} /> : null
}
