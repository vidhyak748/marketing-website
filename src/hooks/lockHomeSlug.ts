import type { CollectionBeforeChangeHook } from 'payload'
import { APIError } from 'payload'

/**
 * The home page's address must stay `home`: it is the page served at `/`, and delete protection is keyed on
 * the slug, so a renamed home page could be deleted. Runs before the field hooks, so it
 * also switches off the auto-generated slug (which would otherwise follow the title) for that page.
 */
export const lockHomeSlug: CollectionBeforeChangeHook = ({ data, operation, originalDoc }) => {
  if (operation !== 'update' || originalDoc?.slug !== 'home') return data

  if (data.slug !== undefined && data.slug !== 'home') {
    throw new APIError('The home page address cannot be changed.', 400, undefined, true)
  }
  return { ...data, slug: 'home', generateSlug: false }
}
