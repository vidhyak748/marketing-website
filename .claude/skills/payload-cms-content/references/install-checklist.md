# Installing Payload into this project (only when the user asks)

Source: `https://payloadcms.com/docs/v3/getting-started/installation.md`. Re-read it first — requirements shift between 3.x releases. Pin every `@payloadcms/*` package and `payload` to the **same** version (3.95.0 at the time of writing).

## Preconditions to check before touching anything
- **Node**: docs require `^22.23.5 || ^24.22.3 || >=26.13.1`. The machine this skill was written on had Node 26.3.1, which does **not** satisfy `>=26.13.1`. Check `node -v` and tell the user if it fails.
- **Next.js**: must be `16.4.5`+ below 17 (this project: 16.5.1 — fine).
- **Cache Components**: this project's `next.config.ts` sets `cacheComponents: true` and `partialPrefetching: true`. The Payload docs say Cache Components can be enabled without admin-panel errors but "full compatibility is not guaranteed" (see the PR linked from the installation docs). Check that page's current status first; if it is still unresolved, tell the user and get a decision (disable `cacheComponents`, or accept the risk) before installing. The template's `unstable_cache` / `revalidateTag` data helpers and draft mode were not written for Cache Components.
- **Decisions to get from the user**: database adapter (`@payloadcms/db-mongodb` | `db-postgres` | `db-sqlite`) and whether to localize content (Malayalam/English).
- AGENTS.md says Next.js here differs from training data: skim the relevant `node_modules/next/dist/docs/` pages before editing routes/config.

## Steps
1. `pnpm add payload @payloadcms/next @payloadcms/richtext-lexical @payloadcms/plugin-seo sharp graphql` plus exactly one DB adapter. Add `@payloadcms/ui` / `@payloadcms/live-preview-react` only if live preview is wanted.
2. **Route groups.** Payload needs `src/app/(payload)/` (admin, API, importMap, its own root `layout.tsx` with `<html>`). Copy those files from the Payload `3.x` blank template — they are generated boilerplate, never edited. Move the current site into `src/app/(frontend)/`: `layout.tsx` (fonts, `globals.css`, `<html>`), `page.tsx`, and add `[slug]/page.tsx`. `globals.css` must be imported only from the `(frontend)` layout so Payload's admin styling isn't polluted by Tailwind/theme tokens.
3. `next.config.ts`: wrap with `withPayload(nextConfig, { devBundleServerPackages: false })` from `@payloadcms/next/withPayload`; add `images.localPatterns: [{ pathname: '/api/media/file/**' }]`.
4. `tsconfig.json`: add `"@payload-config": ["./src/payload.config.ts"]` under `paths` (keep `@/*`).
5. `src/payload.config.ts` via `buildConfig`: `admin` (`importMap.baseDir`, `user`), `editor` (Lexical), `db`, `collections`, `globals`, `plugins` (SEO), `secret: process.env.PAYLOAD_SECRET`, `sharp`, `typescript.outputFile: path.resolve(dirname, 'payload-types.ts')`, optionally `localization`.
6. `.env`: `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `PREVIEW_SECRET` (and `CRON_SECRET` if jobs are used). Never commit it; add `.env.example`.
7. `package.json` scripts (template at the tag): `"payload": "cross-env NODE_OPTIONS=--no-deprecation payload"`, `"generate:types"`, `"generate:importmap"`.
8. **Convert the pre-install files** (this is why they were written the way they were):
   - Every `src/blocks/*/config.ts`, `src/heros/config.ts`, `src/fields/*.ts`: add `import type { Block } from 'payload'` (or `Field`/`GlobalConfig`) and annotate the export. Fix any literal-type errors this surfaces.
   - Create the `pages`, `media`, `users` collections and globals from the already-written fields/blocks; add access functions, `slugField()`, versions/drafts, revalidation hooks (see `payload-3-cheatsheet.md`).
   - Run `pnpm generate:importmap` then `pnpm generate:types` — this **overwrites** `src/payload-types.ts`. Diff it against the hand-written one; differences mean the config and the fixtures/components disagree, fix the source of truth (config), not the generated file.
   - Replace the bodies of `src/utilities/getPage.ts` / `getGlobal.ts` with Local API calls. Nothing else should need to change; if a component imports a fixture directly, that is a bug to fix now.
   - Seed the database from `src/content/*` (the template's `endpoints/seed` is the pattern), then delete or keep fixtures as seed data.
9. Verify: `pnpm generate:types && npx tsc --noEmit && pnpm build`, then run the dev server and open `/admin`, create the first user, and confirm the home page renders from the database.
