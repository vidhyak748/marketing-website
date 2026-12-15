# Payload 3.96 cheat-sheet

Everything below was checked against the `v3.96.0` tag of `payloadcms/payload` (`templates/website`) or `https://payloadcms.com/docs/v3/<path>.md`. Items marked **(verify)** come from general knowledge — confirm in the docs before relying on them. Do not copy from the repo's `main` branch: it is ahead of 3.95.

Contents: field types · block anatomy · collection anatomy · globals · access · versions/drafts · Local API & caching · revalidation · rich text · media · plugins in the template · localization · types

## Field types
Docs live at `/docs/v3/fields/<type>.md` **(verify the exact list there)**. The ones this site is likely to use: `text`, `textarea`, `richText`, `number`, `select` (`hasMany: true` for multi-select), `radio`, `checkbox`, `date`, `email`, `upload`, `relationship`, `array`, `blocks`, `group`, `tabs`, `row`, `collapsible`. Layout-only fields (`tabs`, `row`, `collapsible`) don't add a level to the data; `group` and named `tabs` do.

Every field takes `name`, `label`, `required`, `defaultValue`, `admin` (`description`, `condition`, `width`, `position: 'sidebar'`, `initCollapsed` for array/blocks), `access`, `hooks`, and `localized: true` (only when localization is configured).

Slug: in 3.96 use the `slugField()` helper — `import { slugField } from 'payload'` and put `slugField()` in `fields` (the template does). Do not use `{ type: 'slug', useAsSlug }` — that is newer than 3.95.

## Block anatomy (`/docs/v3/fields/blocks.md`)
```ts
{
  slug: 'cta',                      // required; saved as `blockType` on every block instance
  interfaceName: 'CallToActionBlock', // generates a top-level TS interface (and GraphQL type)
  labels: { singular: 'Call to Action', plural: 'Calls to Action' },
  imageURL: '/path/to/thumb.png',   // optional admin thumbnail
  fields: [ /* ... */ ],
}
```
- Each instance also stores `id` and an editor-facing `blockName` (hide with `admin.disableBlockName`).
- Used in a collection via `{ name: 'layout', type: 'blocks', blocks: [CallToAction, Content, ...], required: true, admin: { initCollapsed: true } }`.
- If the same block is used in many places, define it once in `buildConfig({ blocks: [...] })` and use `blockReferences: ['slug'], blocks: []` on the field (docs section "Block references"). Referenced blocks are isolated from the parent doc in access control.
- `filterOptions` on the blocks field can limit available blocks by context.
- Render side: map `blockType` → component, as in the template's `RenderBlocks.tsx`:
  ```tsx
  const blockComponents = { cta: CallToActionBlock, content: ContentBlock }
  blocks.map((block, i) => { const C = blockComponents[block.blockType]; return C ? <C key={i} {...block} /> : null })
  ```

## Collection anatomy (template `collections/Pages/index.ts`)
```ts
export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: { create: authenticated, delete: authenticated, read: authenticatedOrPublished, update: authenticated },
  defaultPopulate: { title: true, slug: true },       // what's populated when referenced
  admin: { defaultColumns: ['title','slug','updatedAt'], useAsTitle: 'title', livePreview: { url }, preview },
  fields: [
    { name: 'title', type: 'text', required: true },
    { type: 'tabs', tabs: [
      { label: 'Hero',    fields: [hero] },
      { label: 'Content', fields: [{ name: 'layout', type: 'blocks', blocks: [...], required: true }] },
      { name: 'meta', label: 'SEO', fields: [ /* @payloadcms/plugin-seo fields */ ] },
    ]},
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    slugField(),
  ],
  hooks: { afterChange: [revalidatePage], beforeChange: [populatePublishedAt], afterDelete: [revalidateDelete] },
  versions: { drafts: { autosave: { interval: 100 }, schedulePublish: true }, maxPerDoc: 50 },
}
```
Collection slugs are lowercase plural (`pages`, `media`); block slugs camelCase; interface names PascalCase.

## Globals (header / footer / site settings)
```ts
export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true },
  fields: [{ name: 'navItems', type: 'array', maxRows: 6, fields: [link({ appearances: false })], admin: { initCollapsed: true } }],
  hooks: { afterChange: [revalidateFooter] },
}
```
Register in `buildConfig({ globals: [Header, Footer] })`. Read with `payload.findGlobal({ slug, depth })`.

## Access
Access functions return `boolean` or a `where` query. Template helpers in `src/access/`: `anyone` (`() => true`), `authenticated` (`({req:{user}}) => Boolean(user)`), `authenticatedOrPublished` (logged-in users see everything; the public only `{ _status: { equals: 'published' } }`). Local API calls bypass access unless you pass `overrideAccess: false`.

## Versions & drafts
Enabling `versions.drafts` injects a `_status: 'draft' | 'published'` field. Query published content by default; pass `draft: true` (with `overrideAccess: draft`) when Next `draftMode()` is on — see the template's `[slug]/page.tsx`.

## Local API and caching (server components)
```ts
import configPromise from '@payload-config'
import { getPayload } from 'payload'
const payload = await getPayload({ config: configPromise })
const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, depth: 2, limit: 1, pagination: false, draft, overrideAccess: draft })
const header = await payload.findGlobal({ slug: 'header', depth: 1 })
```
Wrap with React `cache()` per request, and/or `unstable_cache(fn, [key], { tags: ['global_header'] })` for cross-request caching (template `getGlobals.ts`). `generateStaticParams` for `[slug]` pages uses `payload.find` with `select: { slug: true }`, `pagination: false`, filtering out `home`.

## Revalidation hooks
```ts
import { revalidatePath, revalidateTag } from 'next/cache'
export const revalidatePage: CollectionAfterChangeHook<Page> = ({ doc, previousDoc, req: { payload, context } }) => {
  if (!context.disableRevalidate && doc._status === 'published') {
    revalidatePath(doc.slug === 'home' ? '/' : `/${doc.slug}`)
    revalidateTag('pages-sitemap', 'max')   // Next 16 signature: second argument is required
  }
  return doc
}
```

## Rich text (Lexical)
Package `@payloadcms/richtext-lexical`. Configure once globally (`buildConfig({ editor: defaultLexical })`) and per field:
```ts
editor: lexicalEditor({ features: ({ rootFeatures }) => [...rootFeatures, HeadingFeature({ enabledHeadingSizes: ['h2','h3'] }), FixedToolbarFeature(), InlineToolbarFeature()] })
```
Stored value is serialized Lexical JSON; render with the template's `components/RichText` (wraps `@payloadcms/richtext-lexical/react`'s converter) **(verify import path at the tag)**.

## Media (3.96)
`media` collection with `alt`, `folders: true`, and `upload: { staticDir, adminThumbnail: 'thumbnail', focalPoint: true, imageSizes: [{ name, width, height?, crop? }] }`. `sharp` is passed to `buildConfig({ sharp })`. Next config needs `images.localPatterns: [{ pathname: '/api/media/file/**' }]`.

## Plugins the website template wires (`src/plugins/index.ts`)
`@payloadcms/plugin-seo` (meta title/description/image fields), `plugin-redirects`, `plugin-nested-docs` (categories), `plugin-form-builder` (CMS-defined forms), `plugin-search`. This site needs SEO; the others only if the user asks. Note: the appointment request is **not** a form-builder form — it composes a WhatsApp message client-side.

## Localization (`/docs/v3/configuration/localization.md`)
```ts
localization: { locales: [{ label: 'English', code: 'en' }, { label: 'Malayalam', code: 'ml' }], defaultLocale: 'en', fallback: true }
```
Then mark each translatable field `localized: true`; Local API calls take `locale` and `fallbackLocale`. Locale codes are free-form. Not enabled in this project unless the user decides so.

## Types
`payload generate:types` writes `payload-types.ts` (path from `typescript.outputFile`): an interface per collection/global, plus any `interfaceName` block, and a `Config` type used by `getPayload` for inference. Never hand-edit it after generation; change the config and regenerate.
