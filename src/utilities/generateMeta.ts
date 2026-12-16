import type { Metadata } from 'next'

import { absoluteUrl, pagePath } from '@/lib/site-url'
import type { Page } from '@/payload-types'

import { getMedia } from './getMedia'

/** Open Graph defaults shared by every page (a page's own `openGraph` replaces the layout's, so they are repeated here). */
export const openGraphDefaults = { type: 'website', siteName: 'Unfolding Within by Vidhya K', locale: 'en_IN' } as const

/**
 * Metadata for a CMS page: SEO tab title and description, a canonical URL, and matching Open Graph tags.
 * The SEO image is used when set; otherwise the branded `opengraph-image` file applies.
 */
export function generateMeta(page: Page | null): Metadata {
  if (!page) return {}

  const title = page.meta?.title || page.title
  const description = page.meta?.description || undefined
  const url = absoluteUrl(pagePath(page.slug))
  const image = getMedia(page.meta?.image)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...openGraphDefaults,
      url,
      title,
      description,
      ...(image?.url && {
        images: [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined, alt: image.alt }],
      }),
    },
  }
}
