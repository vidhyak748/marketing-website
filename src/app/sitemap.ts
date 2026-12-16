import type { MetadataRoute } from 'next'

import { absoluteUrl, pagePath } from '@/lib/site-url'
import { getPublishedPages } from '@/utilities/getPage'

// Every published CMS page; home is listed first, at the site root.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getPublishedPages()
  return pages
    .filter(({ slug }) => slug)
    .sort((a, b) => Number(b.slug === 'home') - Number(a.slug === 'home'))
    .map(({ slug, updatedAt }) => ({
      url: absoluteUrl(pagePath(slug)),
      lastModified: updatedAt,
      changeFrequency: 'monthly',
      priority: slug === 'home' ? 1 : 0.7,
    }))
}
