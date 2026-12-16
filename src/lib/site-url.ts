/**
 * Public origin of the site, no trailing slash: the explicit `NEXT_PUBLIC_SERVER_URL`, else Vercel's production
 * domain, else local dev. Used for canonical URLs, the sitemap, robots.txt, structured data and link previews.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
).replace(/\/+$/, '')

/** Path of a page: home lives at `/`, every other page at `/<slug>`. */
export const pagePath = (slug?: string | null) => (!slug || slug === 'home' ? '/' : `/${slug}`)

/** Absolute URL for a site path (`/` gives the bare origin). */
export const absoluteUrl = (path = '/') => (path === '/' ? siteUrl : `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`)
