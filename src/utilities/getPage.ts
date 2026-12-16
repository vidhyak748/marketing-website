import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Page } from '@/payload-types'

import { PAGE_LIST_TAG } from './cacheTags'

/** Reads one page by slug. `draft` returns the latest draft and ignores access rules (the preview route only enables draft mode for logged-in editors). */
async function queryPage(slug: string, draft: boolean): Promise<Page | null> {
  const payload = await getPayload({ config })

  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    draft,
    limit: 1,
    pagination: false,
    depth: 2,
    // Public reads go through the collection's access rules, so only published pages come back.
    overrideAccess: draft,
  })

  return result.docs[0] ?? null
}

/** Published read, cached until `revalidateTag('pages_<slug>')` runs (see the Pages revalidation hooks). */
const getCachedPage = (slug: string) =>
  unstable_cache(() => queryPage(slug, false), ['pages', slug], { tags: [`pages_${slug}`] })()

/** Data seam: the published page for a slug, or the latest draft while Draft Mode is on. */
export const getPage = cache(async (slug: string): Promise<Page | null> => {
  const { isEnabled: draft } = await draftMode()
  return draft ? queryPage(slug, true) : getCachedPage(slug)
})

/** Data seam: slug and last change of every published page, for the sitemap. */
export const getPublishedPages = unstable_cache(
  async (): Promise<Pick<Page, 'slug' | 'updatedAt'>[]> => {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'pages',
      select: { slug: true, updatedAt: true },
      limit: 1000,
      pagination: false,
      depth: 0,
      overrideAccess: false,
    })
    return result.docs.map(({ slug, updatedAt }) => ({ slug, updatedAt }))
  },
  ['pages', 'list'],
  { tags: [PAGE_LIST_TAG] },
)
