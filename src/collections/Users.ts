import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

/** Editors who can log in to /admin. Every user is an admin; the first one is created on the first-run screen. */
export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: authenticated,
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [{ name: 'name', type: 'text' }],
  timestamps: true,
}
