import type { ComponentType } from 'react'

import { AboutMe } from '@/blocks/AboutMe/Component'
import { AreasOfSupport } from '@/blocks/AreasOfSupport/Component'
import { GettingStarted } from '@/blocks/GettingStarted/Component'
import { Services } from '@/blocks/Services/Component'
import type { LayoutBlock, Page } from '@/payload-types'

// Registry: blockType -> component.
const blockComponents: { [K in LayoutBlock['blockType']]: ComponentType<Extract<LayoutBlock, { blockType: K }>> } = {
  aboutMe: AboutMe,
  areasOfSupport: AreasOfSupport,
  services: Services,
  gettingStarted: GettingStarted,
}

export function RenderBlocks({ blocks }: { blocks?: Page['layout'] | null }) {
  if (!blocks?.length) return null

  return (
    <>
      {blocks.map((block, i) => {
        // The registry is typed per blockType, but TS cannot correlate it with the union member here.
        const Block = blockComponents[block.blockType] as ComponentType<LayoutBlock> | undefined
        return Block ? <Block key={block.id ?? i} {...block} /> : null
      })}
    </>
  )
}
