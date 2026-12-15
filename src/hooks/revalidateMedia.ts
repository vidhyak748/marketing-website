import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

const GLOBAL_SLUGS = ['header', 'footer', 'siteSettings']

/**
 * Pages and globals embed media (alt text, URLs, sizes) and are cached by tag (`pages_<slug>`, `global_<slug>`),
 * so a changed image has to bust every one of those tags. `revalidatePath` alone does not clear
 * `unstable_cache` entries, hence the explicit tags.
 */
async function revalidateAllContent(payload: Payload) {
  const pages = await payload.find({
    collection: 'pages',
    depth: 0,
    limit: 0,
    pagination: false,
    select: { slug: true },
    overrideAccess: true,
  })

  for (const { slug } of pages.docs) revalidateTag(`pages_${slug}`, 'max')
  for (const slug of GLOBAL_SLUGS) revalidateTag(`global_${slug}`, 'max')
  revalidatePath('/', 'layout')
}

/** Skipped when `context.disableRevalidate` is set (seed scripts run outside a Next.js request). */
export const revalidateMedia: CollectionAfterChangeHook = async ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info('Media changed: revalidating pages and globals')
    await revalidateAllContent(payload)
  }
  return doc
}

export const revalidateMediaDelete: CollectionAfterDeleteHook = async ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info('Media deleted: revalidating pages and globals')
    await revalidateAllContent(payload)
  }
  return doc
}
