import type { Media } from '@/payload-types'

/**
 * Upload fields are typed `number | Media` (an id, or the populated document at depth >= 1).
 * Returns the populated `Media`, or `null` when the field is empty or only holds an id.
 */
export function getMedia(media: number | Media | null | undefined): Media | null {
  return media && typeof media === 'object' ? media : null
}
