/**
 * Seeds an empty database with the site's launch content: the artwork in `public/media`, the `home` page
 * (published) and the header / footer / site-settings globals.
 *
 *   pnpm seed
 *
 * Safe to re-run: existing media (by filename), the `home` page and already-filled globals are left alone.
 * It never creates a user: the first admin is created on the /admin create-first-user screen.
 */
import { readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { getPayload, type DataFromGlobalSlug, type RequiredDataFromCollectionSlug } from 'payload'

import config from '../payload.config'
import { footer, header, siteSettings } from './data/globals'
import { home } from './data/home'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const mediaDir = path.resolve(dirname, '../../public/media')
const IMAGE_EXTENSIONS = new Set(['.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.avif'])

// Hooks that call revalidatePath/revalidateTag throw outside a Next.js request, so every write opts out.
// A fresh object per call: the upload plugin stashes the file in `req.context`, so sharing one object
// between media creates makes every upload after the first skip storage.
const seedContext = () => ({ disableRevalidate: true })

type Json = null | boolean | number | string | Json[] | { [key: string]: Json }
type FixtureMedia = { url: string; alt?: string }

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Fixture media objects look like `{ id, alt, url: '/media/<file>', width, ... }`. */
const isFixtureMedia = (value: unknown): value is FixtureMedia =>
  isRecord(value) && typeof value.url === 'string' && value.url.startsWith('/media/')

/** Alt text per filename, collected from every media object in the fixtures. */
function collectAlts(value: unknown, alts: Map<string, string>): void {
  if (Array.isArray(value)) {
    value.forEach((item) => collectAlts(item, alts))
  } else if (isFixtureMedia(value)) {
    if (value.alt) alts.set(path.basename(value.url), value.alt)
  } else if (isRecord(value)) {
    Object.values(value).forEach((item) => collectAlts(item, alts))
  }
}

/**
 * Deep-copies fixture data for Payload: media objects become the new media ids, and generated fields
 * (`id`, `createdAt`, `updatedAt`, array/block row ids) are dropped so Payload creates them.
 */
function toPayloadData(value: unknown, mediaIds: Map<string, number>): Json {
  if (Array.isArray(value)) return value.map((item) => toPayloadData(item, mediaIds))

  if (isFixtureMedia(value)) {
    const filename = path.basename(value.url)
    const id = mediaIds.get(filename)
    if (id === undefined) throw new Error(`No uploaded media for fixture image "${value.url}"`)
    return id
  }

  if (isRecord(value)) {
    const out: Record<string, Json> = {}
    for (const [key, item] of Object.entries(value)) {
      if (item === undefined) continue
      if (key === 'id' || key === 'createdAt' || key === 'updatedAt') continue
      out[key] = toPayloadData(item, mediaIds)
    }
    return out
  }

  return value as Json
}

async function seed() {
  const payload = await getPayload({ config })

  // 1. Media ---------------------------------------------------------------------------------------------
  const alts = new Map<string, string>()
  collectAlts([home, header, footer, siteSettings], alts)

  const files = (await readdir(mediaDir)).filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())).sort()
  const mediaIds = new Map<string, number>()
  let uploaded = 0

  for (const file of files) {
    const existing = await payload.find({
      collection: 'media',
      where: { filename: { equals: file } },
      limit: 1,
      depth: 0,
      pagination: false,
    })

    if (existing.docs[0]) {
      mediaIds.set(file, existing.docs[0].id)
      payload.logger.info(`media: "${file}" already exists (id ${existing.docs[0].id}), skipped`)
      continue
    }

    const alt = alts.get(file)
    if (!alt) payload.logger.warn(`media: no alt text in the fixtures for "${file}", using the file name`)

    const doc = await payload.create({
      collection: 'media',
      data: { alt: alt ?? path.parse(file).name },
      filePath: path.join(mediaDir, file),
      context: seedContext(),
    })
    mediaIds.set(file, doc.id)
    uploaded++
    payload.logger.info(`media: uploaded "${file}" (id ${doc.id})`)
  }

  // 2. Home page -----------------------------------------------------------------------------------------
  const existingHome = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
    depth: 0,
    pagination: false,
  })

  let pageCreated = false
  if (existingHome.docs[0]) {
    payload.logger.info('pages: "home" already exists, skipped')
  } else {
    await payload.create({
      collection: 'pages',
      data: { ...(toPayloadData(home, mediaIds) as object), _status: 'published' } as unknown as RequiredDataFromCollectionSlug<'pages'>,
      draft: false,
      context: seedContext(),
    })
    pageCreated = true
    payload.logger.info('pages: created and published "home"')
  }

  // 3. Globals (only while still empty) -----------------------------------------------------------------
  const updatedGlobals: string[] = []

  const seedGlobal = async <S extends 'header' | 'footer' | 'siteSettings'>(
    slug: S,
    fixture: unknown,
    isEmpty: (current: DataFromGlobalSlug<S>) => boolean,
  ) => {
    const current = await payload.findGlobal({ slug, depth: 0 })
    if (!isEmpty(current)) {
      payload.logger.info(`globals: "${slug}" already has content, skipped`)
      return
    }
    await payload.updateGlobal({
      slug,
      data: toPayloadData(fixture, mediaIds) as never,
      context: seedContext(),
    })
    updatedGlobals.push(slug)
    payload.logger.info(`globals: seeded "${slug}"`)
  }

  await seedGlobal('header', header, (current) => !current.brand)
  await seedGlobal('footer', footer, (current) => !current.quote)
  await seedGlobal('siteSettings', siteSettings, (current) => !current.email)

  payload.logger.info(
    `Seed done: ${uploaded} media uploaded, home page ${pageCreated ? 'created' : 'unchanged'}, globals updated: ${updatedGlobals.join(', ') || 'none'}`,
  )
}

try {
  await seed()
  process.exit(0)
} catch (error) {
  console.error(error)
  process.exit(1)
}
