import type { PlainLinkField } from '@/payload-types'

/** Resolves a `link` field to an href. Unpopulated references (id only) fall back to `url`. */
export function getLinkHref(link: PlainLinkField): string | null {
  if (link.type === 'reference' && link.reference && typeof link.reference.value === 'object') {
    const slug = link.reference.value.slug
    return slug && slug !== 'home' ? `/${slug}` : '/'
  }
  return link.url ?? null
}
