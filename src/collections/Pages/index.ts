import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { AboutMe } from '@/blocks/AboutMe/config'
import { AppointmentRequest } from '@/blocks/AppointmentRequest/config'
import { AreasOfSupport } from '@/blocks/AreasOfSupport/config'
import { Contact } from '@/blocks/Contact/config'
import { Services } from '@/blocks/Services/config'
import { SessionTimings } from '@/blocks/SessionTimings/config'
import { hero } from '@/heros/config'
import { lockHomeSlug } from '@/hooks/lockHomeSlug'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    // The home page can never be deleted; the `where` form also protects bulk deletes.
    delete: ({ req: { user } }) => (user ? { slug: { not_equals: 'home' } } : false),
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // What is populated when a page is referenced from a link field.
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    useAsTitle: 'title',
    livePreview: {
      url: ({ data, req }) => generatePreviewPath({ slug: data?.slug, collection: 'pages', req }),
    },
    preview: (data, { req }) => generatePreviewPath({ slug: data?.slug as string | undefined, collection: 'pages', req }),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Page title',
      required: true,
      admin: { description: 'Used in the browser tab and to build the page address.' },
    },
    {
      type: 'tabs',
      tabs: [
        { label: 'Hero', fields: [hero] },
        {
          label: 'Page sections',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Sections',
              blocks: [AboutMe, AreasOfSupport, Services, SessionTimings, AppointmentRequest, Contact],
              required: true,
              admin: { initCollapsed: true, description: 'Drag sections to reorder them.' },
            },
          ],
        },
        {
          // Named tab: stores `meta.title`, `meta.description`, `meta.image` (the SEO plugin's shape).
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({ titlePath: 'meta.title', descriptionPath: 'meta.description', imagePath: 'meta.image' }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({ hasGenerateFn: true, titlePath: 'meta.title', descriptionPath: 'meta.description' }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Publish date',
      admin: { position: 'sidebar', description: 'Filled in automatically the first time the page is published.' },
    },
    // Unique + indexed. The home page's address is locked (read-only, and `lockHomeSlug` rejects changes).
    slugField({
      overrides: (field) => {
        const slug = field.fields[1]
        if (slug?.type === 'text' && slug.name === 'slug') {
          slug.label = 'Page address'
          // Field-level update access also makes the field read-only in the admin for the home page.
          slug.access = { ...slug.access, update: ({ doc }) => doc?.slug !== 'home' }
        }
        return field
      },
    }),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [lockHomeSlug, populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        // Short interval so live preview follows typing closely.
        interval: 375,
      },
    },
    maxPerDoc: 50,
  },
}
