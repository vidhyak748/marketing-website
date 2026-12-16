# Unfolding Within: Vidhya K, Consultant Psychologist & Therapist

Marketing website for Vidhya K, a consultant psychologist and therapist who offers online, one-to-one sessions for adolescents and adults in Malayalam and English.

The site runs on Next.js. All of its content (pages, sections, header, footer and site settings) is edited in Payload CMS at `/admin`, so copy and images can change without a code change.

## Tech stack

| Area | Used |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| CMS | Payload CMS 3.96, with drafts, live preview and an SEO plugin |
| Database | PostgreSQL on Supabase (`@payloadcms/db-postgres`) |
| Media storage | Supabase Storage through its S3 API (`@payloadcms/storage-s3`) |
| UI | shadcn/ui (Base UI variant `base-maia`), Tailwind CSS 4, Hugeicons, Motion |
| Hosting | Vercel |
| Tooling | pnpm 12, Node 24 |

## Page sections

The home page is put together from these CMS blocks, which editors can reorder or edit in `/admin`:

- **Bento hero**: the opening section
- **About me**
- **Services**
- **Areas of support**: for example stress and anxiety, emotional regulation, adolescent concerns and life transitions
- **Session timings**
- **Appointment request**
- **Contact**

## Project structure

```
src/
  app/(frontend)/    public site: home, [slug] pages, preview routes, OG image
  app/(payload)/     Payload admin (/admin) and API routes (/api)
  collections/       Pages, Media, Users
  Header/ Footer/ SiteSettings/   global content
  heros/ blocks/     section components with their CMS configs
  components/        shared UI (shadcn/ui in components/ui)
  utilities/         data access: getPage.ts, getGlobal.ts and helpers
  migrations/        database migrations
  seed/              first-run content
  payload.config.ts  Payload configuration
public/media/        artwork used by the seed content
```

## Getting started

Requirements: Node 24 and pnpm 12. Both versions are pinned in `package.json`. You also need a Supabase project with a public storage bucket.

```bash
pnpm install
cp .env.example .env        # then fill in the values (see below)
pnpm migrate                # create the database tables
pnpm seed                   # optional: load the launch content into an empty database
pnpm dev
```

- Site: http://localhost:3000
- CMS: http://localhost:3000/admin. The first visit asks you to create the first admin user.

### Environment variables

`.env.example` lists every variable, with comments on where to find each value. In short:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Supabase transaction pooler connection string, used at runtime |
| `DATABASE_URL_DIRECT` | Supabase session pooler connection string, used by migrations |
| `PAYLOAD_SECRET` | Signs CMS logins |
| `NEXT_PUBLIC_SERVER_URL` | Public URL of the site, with no trailing slash |
| `PREVIEW_SECRET` | Secures draft and live preview links |
| `CRON_SECRET` | Authorises scheduled job runs |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Supabase Storage (S3 API) for uploaded media |

Generate the secrets with `openssl rand -hex 32`. Never commit `.env` or `.env.production`; both are git-ignored.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` / `pnpm start` | Make a production build / serve it |
| `pnpm build:vercel` | Run migrations, then build (the Vercel build command) |
| `pnpm lint` | Run ESLint |
| `pnpm migrate:create <name>` | Create a migration after a schema change |
| `pnpm migrate` / `pnpm migrate:status` | Apply pending migrations / list their status |
| `pnpm seed` | Load the launch content. Safe to re-run: existing content is left alone. |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after a config change |
| `pnpm generate:importmap` | Regenerate the admin import map after a config change |

## Working with the CMS

- **Schema changes go through migrations.** Schema push is turned off because development and production share one database. After a change to a collection, global or block, run `pnpm migrate:create <name>` and commit the generated files. The deploy then applies them with `pnpm migrate`.
- **After changing the Payload config,** run `pnpm generate:types` and `pnpm generate:importmap`. Don't edit `src/payload-types.ts` by hand.
- **Read content only through** `src/utilities/getPage.ts` and `src/utilities/getGlobal.ts`.
- **Editing conventions** for content and sections are in `.claude/skills/payload-cms-content/SKILL.md`. UI conventions are in `.claude/skills/shadcn-first/SKILL.md`.

## Deployment (Vercel)

1. Import the repository into Vercel.
2. Set the build command to `pnpm build:vercel`, so migrations run before each build.
3. Add the production values of the environment variables above in **Project Settings → Environment Variables**. Vercel does not read a local `.env.production`.
4. Set `NEXT_PUBLIC_SERVER_URL` to the production domain.

A deploy runs `pnpm migrate` against whichever database `DATABASE_URL_DIRECT` points to. Give a separate deployment its own Supabase project unless it is meant to share the live database.

## License

Private and proprietary. All rights reserved.
