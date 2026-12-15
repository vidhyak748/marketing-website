'use client'

import { useRowLabel } from '@payloadcms/ui'

type RowData = {
  title?: unknown
  label?: unknown
  link?: { label?: unknown } | null
  tag?: unknown
  text?: unknown
  placement?: unknown
}

const MAX_LENGTH = 60

const clean = (value: unknown): string => {
  if (typeof value !== 'string') return ''
  const text = value.trim()
  return text.length > MAX_LENGTH ? `${text.slice(0, MAX_LENGTH - 1).trimEnd()}…` : text
}

/** "baseLeft" -> "Base left" (select values such as ornament placements). */
const humanise = (value: string) => {
  const words = value.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

/**
 * Generic array-row label for the admin: the first non-empty of title / label / link label / tag / text /
 * placement, so editors see "Anxiety support" instead of "Item 01". Falls back to "Item NN".
 */
export const RowLabel = () => {
  const { data, rowNumber } = useRowLabel<RowData>()

  const text =
    clean(data?.title) ||
    clean(data?.label) ||
    clean(data?.link?.label) ||
    clean(data?.tag) ||
    clean(data?.text) ||
    (typeof data?.placement === 'string' && data.placement ? humanise(data.placement) : '')

  return <span>{text || `Item ${String((rowNumber ?? 0) + 1).padStart(2, '0')}`}</span>
}
