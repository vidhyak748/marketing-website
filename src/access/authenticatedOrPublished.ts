import type { Access } from 'payload'

/** Logged-in editors see everything (including drafts); the public only sees published documents. */
export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true

  return { _status: { equals: 'published' } }
}
