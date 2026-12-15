<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Payload CMS (installed)

Payload CMS 3.96.0 is installed; all site content is edited at `/admin`.

- Schema changes need a migration: `pnpm migrate:create <name>` → commit the generated migration → deploy runs `pnpm migrate`. Never enable `push` (dev and prod share one database).
- After changing the Payload config, run `pnpm generate:types` and `pnpm generate:importmap`. Never hand-edit `src/payload-types.ts`.
- Read data only through `src/utilities/getPage.ts` / `getGlobal.ts`.
- Before changing any content or section, read `.claude/skills/payload-cms-content/SKILL.md`.

## UI is built with shadcn/ui, via the shadcn MCP

Every UI element uses shadcn/ui components (this project uses the Base UI variant, `base-maia`, with hugeicons). Search the shadcn registry with the shadcn MCP tools (or `pnpm exec shadcn search|view|add`) before writing any component, install what exists with the CLI, and write a custom component only when the registry has nothing that covers the need. Read `.claude/skills/shadcn-first/SKILL.md` before adding or changing any UI.
