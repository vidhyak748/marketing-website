import type { ComponentType } from 'react'

import type { LayoutBlockPlaceholder, Page } from '@/payload-types'

// Registry: blockType -> component. Empty until the first layout block is built.
const blockComponents: Partial<Record<LayoutBlockPlaceholder['blockType'], ComponentType<LayoutBlockPlaceholder>>> = {}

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
