import type { ComponentType } from 'react'

import { AboutMe } from '@/blocks/AboutMe/Component'
import { AppointmentRequest } from '@/blocks/AppointmentRequest/Component'
import { AreasOfSupport } from '@/blocks/AreasOfSupport/Component'
import type { BlockContext } from '@/blocks/context'
import { Contact } from '@/blocks/Contact/Component'
import { Services } from '@/blocks/Services/Component'
import { SessionTimings } from '@/blocks/SessionTimings/Component'
import type { Page } from '@/payload-types'

type LayoutBlock = Page['layout'][number]

type BlockProps<K extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: K }> & {
  context?: BlockContext
}

// Registry: blockType -> component.
const blockComponents: { [K in LayoutBlock['blockType']]: ComponentType<BlockProps<K>> } = {
  aboutMe: AboutMe,
  areasOfSupport: AreasOfSupport,
  services: Services,
  sessionTimings: SessionTimings,
  appointmentRequest: AppointmentRequest,
  contact: Contact,
}

export function RenderBlocks({ blocks }: { blocks?: Page['layout'] | null }) {
  if (!blocks?.length) return null

  // Page-level data shared between blocks: the appointment form offers exactly the hours the
  // sessionTimings block(s) on the same page show, and the areasOfSupport titles as its "Main concern"
  // choices, so each is stored once.
  const context: BlockContext = {
    schedules: blocks.flatMap((block) => (block.blockType === 'sessionTimings' ? block.schedules : [])),
    areaTitles: blocks.flatMap((block) =>
      block.blockType === 'areasOfSupport' ? block.items.map((item) => item.title) : [],
    ),
  }

  return (
    <>
      {blocks.map((block, i) => {
        // The registry is typed per blockType, but TS cannot correlate it with the union member here.
        const Block = blockComponents[block.blockType] as ComponentType<LayoutBlock & { context?: BlockContext }> | undefined
        return Block ? <Block key={block.id ?? i} {...block} context={context} /> : null
      })}
    </>
  )
}
