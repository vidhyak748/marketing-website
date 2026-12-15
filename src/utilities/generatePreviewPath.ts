import type { CollectionSlug, PayloadRequest } from 'payload'

/** Query string of the preview route (`/next/preview`, added with the draft-mode work in Phase 5). */
export type PreviewSearchParams = {
  path: string
  previewSecret: string
}

const collectionPrefixMap: Partial<Record<CollectionSlug, string>> = {
  pages: '',
}

type Props = {
  collection: keyof typeof collectionPrefixMap
  slug?: string | null
  req: PayloadRequest
}

/** Admin "Preview" / live-preview URL for a document, signed with `PREVIEW_SECRET`. */
export const generatePreviewPath = ({ collection, slug }: Props): string | null => {
  if (slug === undefined || slug === null) return null

  // `home` lives at `/`, every other page at `/<slug>`.
  const path = slug === 'home' ? '/' : `${collectionPrefixMap[collection]}/${encodeURIComponent(slug)}`

  const params = new URLSearchParams({
    path,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${params.toString()}`
}
