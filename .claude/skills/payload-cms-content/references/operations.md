# Operations: migrations, seeding, deploying

Payload 3.96.0 on Postgres (Supabase), media in Supabase Storage (S3 API), hosted on Vercel. Dev and production share **one database**, so schema changes must always go through migrations.

## Migration workflow
`push` is off in `src/payload.config.ts` — never turn it on. The database schema only changes when a migration runs.

1. Change a collection / global / block config.
2. `pnpm generate:types` and `pnpm generate:importmap` (the latter only when an admin component path changed).
3. `pnpm migrate:create <short_name>` — writes `src/migrations/<timestamp>_<name>.ts` + `.json` and updates `src/migrations/index.ts`. Read the generated SQL; a rename shows up as drop + add, so edit it by hand if data must survive.
4. `pnpm migrate` applies pending migrations to the database (`pnpm migrate:status` lists them).
5. Commit the migration files together with the config change.

`migrate*` and `seed` scripts set `PAYLOAD_DB_DIRECT=1`, which makes `payload.config.ts` use `DATABASE_URL_DIRECT` (Supabase session pooler, port 5432). The running site uses `DATABASE_URL` (transaction pooler, port 6543). Never run migrations through the transaction pooler.

If a migration has already been applied and you need to change it, write a new migration instead.

## Seeding (bootstrapping only)
`pnpm seed` (`src/seed/index.ts`, data in `src/seed/data/`) fills an empty database with the launch content: media from `public/media`, the published `home` page and the header / footer / site-settings globals. It is safe to re-run (existing media, the `home` page and already-filled globals are skipped) and never creates a user — create the first admin on the `/admin` create-first-user screen. It passes `context.disableRevalidate` so hooks do not call `revalidatePath` outside a request. After launch, content changes happen in `/admin`, not in the seed data; do not keep the seed data in sync with the live site.

## Deploying to Vercel
- **Build command**: `pnpm build:vercel` (`pnpm migrate && next build`), so every deploy applies pending migrations first.
- **Node**: 24.x. `package.json` pins 24.24.0 through `devEngines.runtime`; set the Vercel project's Node.js version to 24.x to match.
- **Environment variables**: set every variable from `.env.example` in Vercel (Project Settings → Environment Variables); Vercel does not read a local `.env.production`. `DATABASE_URL_DIRECT` is needed at build time because migrations run there.
- **Function region**: pick a region near the Supabase project's region (Project Settings → Functions → Region) to keep database round trips short.
- **Supabase Storage**: the bucket must be **Public**, and `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_BUCKET` must match its S3 connection settings. Uploads go straight from the browser to the bucket (`clientUploads`); files are served at `/api/media/file/<name>`.
- **Plan**: the Vercel Hobby plan is for non-commercial use only; use Pro for a business site.
- After the first deploy, open `/admin`, create the first user, and run `pnpm seed` locally against the production variables only if the database is empty.

## Caching and revalidation
Cache Components is off. `getPage` / `getGlobal` wrap the Local API in `unstable_cache` with tags `pages_<slug>` / `global_<slug>`; collection and global `afterChange` hooks call `revalidateTag(tag, 'max')` (and `revalidatePath` for pages). Saving a Media document revalidates every page and global tag (`src/hooks/revalidateMedia.ts`), because they embed media. Draft Mode reads uncached.
