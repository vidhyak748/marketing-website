import type { ComponentType } from 'react'

import { AboutMe } from '@/blocks/AboutMe/Component'
import type { LayoutBlock, Page } from '@/payload-types'

// Registry: blockType -> component.
const blockComponents: { [K in LayoutBlock['blockType']]: ComponentType<Extract<LayoutBlock, { blockType: K }>> } = {
  aboutMe: AboutMe,
}

export function RenderBlocks({ blocks }: { blocks?: Page['layout'] | null }) {
  if (!blocks?.length) return null

  return (
    <>
      {blocks.map((block, i) => {
        const Block = blockComponents[block.blockType]
        return Block ? <Block key={block.id ?? i} {...block} /> : null
      })}
    </>
  )
}
