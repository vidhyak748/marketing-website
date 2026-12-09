---
name: payload-cms-content
description: Conventions for building every page, section, hero, block, nav/footer and piece of site copy in this project so it drops straight into Payload CMS 3.x later. Use this skill whenever you add or change ANY page, section, UI block, component that shows editable text/images/links, site content, fixtures, or data fetching in this website — even if the request never mentions Payload or a CMS. Also use it when the user asks about the CMS, content model, blocks, collections, globals or "making content editable". Payload is NOT installed yet; this skill defines how to build now without breaking the build, and the checklist for when it gets installed.
---

# Payload CMS-ready content (target: Payload 3.95.0)

This site will use Payload CMS, but Payload is **not installed yet** and must not be installed unless the user asks. Until then, every section is built so that adopting Payload is mechanical — add imports, wire a config, swap one data function — rather than a rewrite. The reason is cost: copy hardcoded in JSX, or props shaped by the first mockup, has to be reverse-engineered into a schema later. A section built as a Payload block from day one already *is* its schema.

**Version.** Target `payload@3.95.0`, npm `latest` on 2026-12-09 (check: `npm view payload dist-tags`). Payload 4.0 is in beta (`4.0.0-beta.13`) — do not target it, and expect this skill to need a refresh if Payload is installed after 4.0 ships. The `main` branch of the Payload repo is ahead of 3.95 (e.g. it uses a `type: 'slug'` field that 3.95 does not have), so for examples use the `v3.95.0` tag or `https://payloadcms.com/docs/v3/<path>.md` (append `.md` to any v3 docs path to get plain markdown). If this skill and the v3 docs disagree, the docs win — fix the skill.

## The one rule: a section is a block

Every visible section of a page is a **block**: a Payload block schema + a React component that takes that schema's data as props + one entry in a registry. Never put editable copy, image paths, links, or lists inline in a component.

```
src/
  blocks/
    <Name>/config.ts        # Payload block schema (real Payload syntax)
    <Name>/Component.tsx    # server component; props = generated-type shape
    RenderBlocks.tsx        # registry: blockType -> component
  heros/                    # hero variants + config.ts + RenderHero.tsx (a hero is a field group, not a block)
  fields/                   # reusable field factories (link, linkGroup, sectionHeading ...)
  collections/              # pages, media, users ... (once Payload exists)
  globals/ (or Header/, Footer/)
  content/                  # typed fixtures standing in for CMS documents (pre-install only)
  utilities/                # getPage / getGlobal data seams
  payload-types.ts          # hand-mirrored now, generated later (see below)
```

This mirrors the official `templates/website` at v3.95.0, so snippets from Payload docs/templates transplant cleanly. Existing shadcn UI stays in `src/components/ui`.

## Pre-install conventions (so `pnpm build` passes without Payload)

Everything an agent writes is type-checked by `pnpm build`, so nothing may import from `payload` or `@payloadcms/*` yet.

1. **Block config = plain exported object in real Payload syntax**, no `payload` import, no `as const`. Use real field `type`s, `name`s, `slug`, `interfaceName`, `labels`, `admin`. At install time each file gets `import type { Block } from 'payload'` and a `: Block` annotation — one line per file.
   ```ts
   // src/blocks/AreasOfSupport/config.ts
   export const AreasOfSupport = {
     slug: 'areasOfSupport',            // camelCase; saved on each block as `blockType`
     interfaceName: 'AreasOfSupportBlock', // PascalCase + "Block"
     labels: { singular: 'Areas of Support', plural: 'Areas of Support' },
     fields: [ /* ... */ ],
   }
   ```
2. **Component props come from `src/payload-types.ts`**, a hand-written file shaped exactly like `payload generate:types` output, so `import type { AreasOfSupportBlock } from '@/payload-types'` keeps working after generation overwrites the file. Match generated conventions: optional fields are `field?: T | null`, required fields `field: T`, every block has `id?: string | null`, `blockName?: string | null`, `blockType: '<slug>'`; arrays of items carry `id?: string | null`; `upload`/`relationship` fields are `string | Media` (an id, or the populated doc at depth ≥ 1) — render code must handle both, so write a tiny `typeof x === 'object'` guard rather than assuming populated. Keep doc `id` as `string` (final type depends on the DB adapter).
3. **Content lives in typed fixtures**, never in JSX: `src/content/<page>.ts` exports objects typed as `Page` (with `hero` and `layout: [...]` of blocks, `_status: 'published'`, `slug`, `title`, `meta`). Globals (header, footer, site settings) go in `src/content/globals.ts`.
4. **One data seam.** Pages and layouts get documents only through `src/utilities/getPage.ts` / `getGlobal.ts` (same names/behaviour as the template's `getDocument` / `getCachedGlobal`). Today they return fixtures; at install they call `getPayload({ config })` → `payload.find` / `findGlobal`. Components and routes never import a fixture directly — that is what makes the swap one-file.
5. **Short copy → `text`/`textarea`; formatted prose → `richText`.** Rich text is Lexical JSON, which is painful to hand-write in fixtures; reserve it for genuinely formatted body copy. Headings with styled emphasis (the design's serif-italic words) are modelled as separate text fields (e.g. `before` / `emphasis` / `after`), not as markup inside a string. Fixture strings carry no leading/trailing spaces; the component inserts the spaces between `before`, `emphasis` and `after`.
6. **Choices are `select` fields with stable string values**, never CSS classes or hex colours: `tone: 'blush' | 'sand' | 'coral' | 'apricot'`, `icon: 'flower' | 'heart'`. The component maps value → token (`bg-blush` …). Colours and fonts live in `src/app/globals.css` (`@theme inline` tokens, `font-serif` for emphasis, `font-sans` otherwise) — reference tokens, never copy their values into blocks.
7. **Links use the template's `link` field shape**: `{ type: 'reference' | 'custom', url?, reference?, label, newTab?, appearance? }` — via a shared `src/fields/link.ts` factory. External/WhatsApp/tel/mail targets are `type: 'custom'`.
8. **Media is a `media` upload collection** with `alt`; in fixtures use plain objects `{ id, alt, url, width, height }` served from `public/`. Use `next/image`.
9. **Pages**: a `pages` collection with `title`, `slug`, `hero` (group), `layout` (blocks field), `meta` (SEO), `publishedAt`, drafts enabled. Home is the page whose slug is `home`. Next 16 `params` is a `Promise` — `await` it (and read `node_modules/next/dist/docs/` for anything else, per AGENTS.md).
10. **Build the markup from shadcn components.** A block's `Component.tsx` composes shadcn primitives (Button, Card, Badge, …) and only writes custom components where the registry has nothing — follow the `shadcn-first` skill. This skill decides where the content comes from; that one decides what the markup is made of.
11. **This project has `cacheComponents: true` (and `partialPrefetching`) in `next.config.ts`.** Fixtures are static so they are unaffected, but any future runtime data access during prerender (the Local API, `draftMode()`, `cookies()`) must be handled the Cache Components way — read `node_modules/next/dist/docs/` on caching before writing it, and see the install checklist, because Payload does not guarantee full compatibility with Cache Components.
12. **Server components by default.** Only the truly interactive piece (e.g. the appointment form) is `'use client'`, and it receives its options as props from the block, not constants in the file.

## Procedure for a new section

If no section exists yet, the first one also has to create the shared files (`payload-types.ts`, `getPage.ts`, `RenderBlocks.tsx`, `fields/sectionHeading.ts`, the `content/home.ts` fixture, the `page.tsx` that renders it). `references/worked-example.md` has all of them, written out and build-verified — start there, and copy its signatures (`getPage(slug): Promise<Page | null>`) so every section agrees.

1. Decide the block `slug`, `interfaceName`, and the fields an editor would want to change (text, items array, tone/icon selects, links). Fields that never change per page (layout spacing) stay in the component.
2. Write `config.ts` (plain object). Reuse shared fields from `src/fields/` before inventing new ones; if the same group appears in ≥2 blocks, extract a factory there.
3. Add the interface to `src/payload-types.ts` and extend the `Page['layout']` union.
4. Write `Component.tsx` against that type: no literals for copy, handle empty/optional arrays, `id` for list keys.
5. Register the slug in `RenderBlocks.tsx`.
6. Add the block (with realistic copy) to the relevant fixture in `src/content/`.
7. `npx tsc --noEmit` and `pnpm build`. Both must pass with Payload uninstalled.

Heroes follow the template: a `hero` group field on `pages` (`type` select + content fields) rendered by `RenderHero`, instead of a block in `layout`.

## When the user says "install Payload now"

Read `references/install-checklist.md` — do not improvise from memory. It covers packages, the `(payload)`/`(frontend)` route-group split, `withPayload`, tsconfig alias, env vars, the Node version requirement, and the per-file edits that convert the pre-install conventions into the real thing.

## Reference files

- `references/worked-example.md` — the first section built end to end, including the shared bootstrap files. Read before building the first section, and as a model for later ones.
- `references/payload-3-cheatsheet.md` — field types, block/collection/global anatomy, Local API, revalidation, access, drafts, localization. Read when writing a `config.ts` with anything beyond text fields.
- `references/site-section-map.md` — proposed block breakdown for this site's designed sections (hero, areas of support, services, getting started, session timings, appointment request). Read before building any of those sections; it is a proposal, so adjust it if the design or user says otherwise.
- `references/install-checklist.md` — the install procedure above.

## Site-level metadata

`src/app/layout.tsx` still has the starter `metadata` ("Create Next App"). Page titles/descriptions will come from each page's `meta` (SEO) group and site-wide defaults from the `siteSettings` global; until the user asks, leave the layout metadata alone, but never hardcode a page-specific title or description in a route — put it in the fixture's `meta`.

## Open decisions (ask the user before they matter; don't bake in)

- **Database adapter**: MongoDB, Postgres or SQLite — decides doc `id` type and env var. Not needed until install.
- **Content localization**: whether site copy itself is Malayalam/English. Payload localizes per field (`localized: true`), so keeping all copy in plain fields now makes it a later one-line change per field. Do not add `localized` or a `ml` locale unprompted.
