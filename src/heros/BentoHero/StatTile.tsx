import type { StatTileBlock } from '@/payload-types'

import { FactItem } from './FactItem'

type Props = Omit<StatTileBlock, 'blockType' | 'id' | 'blockName'> & { index: number; className?: string }

/** A stat has no icon, so it renders as a fact with an empty pebble. `tone` is unused: the pebble tint cycles by position. */
export function StatTile({ value, label, index, className }: Props) {
  return <FactItem index={index} title={value} text={label} className={className} />
}
