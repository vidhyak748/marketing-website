import type { Schedule } from '@/lib/schedule'

/**
 * Page-level data that `RenderBlocks` hands to every block next to the block's own fields, so blocks that
 * depend on a sibling block (the appointment form needs the session schedules) get one source of truth
 * without knowing about each other.
 */
export type BlockContext = {
  schedules: Schedule[]
}
