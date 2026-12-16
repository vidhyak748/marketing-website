import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '@/payload-types'
import { PAGE_LIST_TAG } from '@/utilities/cacheTags'

const pathFor = (slug?: string | null) => (slug === 'home' ? '/' : `/${slug}`)

/** Skipped when `context.disableRevalidate` is set (seed scripts run outside a Next.js request). */
export const revalidatePage: CollectionAfterChangeHook<Page> = ({ doc, previousDoc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    if (doc._status === 'published') {
      const path = pathFor(doc.slug)
      payload.logger.info(`Revalidating page at path: ${path}`)
      revalidatePath(path)
      revalidateTag(`pages_${doc.slug}`, 'max')
      revalidateTag(PAGE_LIST_TAG, 'max')
    }

    // Unpublished, or the slug changed: the old path/tag must not keep serving stale content.
    if (previousDoc?._status === 'published' && (doc._status !== 'published' || previousDoc.slug !== doc.slug)) {
      const oldPath = pathFor(previousDoc.slug)
      payload.logger.info(`Revalidating old page at path: ${oldPath}`)
      revalidatePath(oldPath)
      revalidateTag(`pages_${previousDoc.slug}`, 'max')
      revalidateTag(PAGE_LIST_TAG, 'max')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    revalidatePath(pathFor(doc?.slug))
    revalidateTag(`pages_${doc?.slug}`, 'max')
    revalidateTag(PAGE_LIST_TAG, 'max')
  }
  return doc
}
