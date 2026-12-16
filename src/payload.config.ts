import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import type { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import type { Page } from './payload-types'
import { SiteSettings } from './SiteSettings/config'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverURL = process.env.NEXT_PUBLIC_SERVER_URL ?? ''

const generateTitle: GenerateTitle<Page> = ({ doc }) =>
  doc?.title ? `${doc.title} · Unfolding Within` : 'Unfolding Within'

const generateURL: GenerateURL<Page> = ({ doc }) =>
  doc?.slug && doc.slug !== 'home' ? `${serverURL}/${doc.slug}` : serverURL

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Unfolding Within',
      // favicon.ico comes from the app/ file convention. Replace Payload's default favicons, OG image and "Payload App" share text with the site's own.
      icons: [
        { rel: 'icon', type: 'image/png', url: '/icons/icon-192.png', sizes: '192x192' },
        { rel: 'apple-touch-icon', type: 'image/png', url: '/apple-icon.png', sizes: '180x180' },
      ],
      defaultOGImageType: 'off',
      openGraph: {
        siteName: 'Unfolding Within',
        title: 'Unfolding Within',
        description: 'Content admin for Unfolding Within.',
      },
    },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  editor: lexicalEditor(),
  collections: [Pages, Media, Users],
  globals: [Header, Footer, SiteSettings],
  db: postgresAdapter({
    pool: {
      // Runtime uses the transaction pooler; migrations (PAYLOAD_DB_DIRECT=1) use the session pooler.
      connectionString:
        process.env.PAYLOAD_DB_DIRECT === '1' ? process.env.DATABASE_URL_DIRECT : process.env.DATABASE_URL,
    },
    // Never push the schema: dev and production share one database, so it only changes through migrations.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  plugins: [
    seoPlugin({
      // SEO fields are placed manually in the Pages "SEO" tab, so no `collections` here (it would append a second `meta` group).
      generateTitle,
      generateURL,
    }),
    s3Storage({
      collections: { media: true },
      bucket: process.env.S3_BUCKET ?? '',
      // Upload straight from the browser to storage (avoids Vercel's 4.5 MB request limit).
      clientUploads: true,
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION,
        // Supabase Storage's S3 API is path-style only.
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID ?? '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? '',
        },
      },
    }),
  ],
  secret: process.env.PAYLOAD_SECRET || '',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
