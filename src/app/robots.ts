import type { MetadataRoute } from 'next'

import { absoluteUrl } from '@/lib/site-url'

// Keep the CMS, its API and the preview routes out of search; uploaded images (served from /api/media/) stay crawlable.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/api/media/'],
      disallow: ['/admin', '/api/', '/next/'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
