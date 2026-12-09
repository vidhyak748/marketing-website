<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Content is built Payload-CMS-ready

Payload CMS 3.x will be added later but is **not installed yet** — do not install it unless asked. Every page, section, hero, header/footer and piece of copy must be built as a Payload block/field/global with typed fixtures, so installing Payload later is mechanical. Before adding or changing any section or content, read `.claude/skills/payload-cms-content/SKILL.md` (it has the conventions, a new-section checklist, a proposed block map for this site's designed sections, and the install checklist).

## UI is built with shadcn/ui, via the shadcn MCP

Every UI element uses shadcn/ui components (this project uses the Base UI variant, `base-maia`, with hugeicons). Search the shadcn registry with the shadcn MCP tools (or `pnpm exec shadcn search|view|add`) before writing any component, install what exists with the CLI, and write a custom component only when the registry has nothing that covers the need. Read `.claude/skills/shadcn-first/SKILL.md` before adding or changing any UI.
