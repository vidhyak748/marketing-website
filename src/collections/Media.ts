import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { revalidateMedia, revalidateMediaDelete } from '@/hooks/revalidateMedia'

/**
 * Images (and other files) used across the site. Files live in Supabase Storage through the S3 adapter
 * configured in `payload.config.ts`, so no `staticDir` is set here.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
  },
  hooks: {
    afterChange: [revalidateMedia],
    afterDelete: [revalidateMediaDelete],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description:
          'Describe the image in a short sentence for people who cannot see it (screen readers) and for search engines, e.g. "Vidhya smiling in a sunlit room". For decorative artwork a short label such as "Decorative flower" is enough.',
      },
    },
  ],
  upload: {
    // Lets editors choose which part of a photo stays visible when it is cropped.
    focalPoint: true,
    adminThumbnail: 'thumbnail',
    imageSizes: [
      { name: 'thumbnail', width: 300 },
      // Link-preview (Open Graph) size used by the SEO image field.
      { name: 'og', width: 1200, height: 630, crop: 'center' },
    ],
  },
}
