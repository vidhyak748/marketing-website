---
name: shadcn-first
description: Rules for building ANY UI in this project with shadcn/ui components, using the shadcn MCP server (and CLI as fallback) to find, inspect and install them. Use this skill whenever you add, change or style any UI element in this website — buttons, links styled as buttons, cards, badges, inputs, selects, forms, nav, menus, dialogs, tabs, toggles, accordions, separators, tooltips, sheets, tables, or a whole section/page — even if the request never mentions shadcn or components. Always check the shadcn registry first; only write a custom component when the registry has nothing that covers the need. Also use when the user asks to "add a component", install a shadcn item, or asks what UI components are available.
---

# shadcn first — always check the registry before writing UI

This project uses shadcn/ui for every component. The reason: shadcn components carry the project's theme (tokens in `src/app/globals.css`), accessibility behaviour from Base UI, and consistent variants. A hand-rolled button or select looks almost right, drifts from the theme, and has to be rewritten later. So the rule is:

> **If a shadcn registry item covers the need, install and use it. Write a custom component only when the registry has nothing for that need.**

"Covers the need" means a `ui` primitive, a `block`, or an `example` you can adapt. Nothing in the registry is a marketing hero, navbar or footer, so those *section-level compositions* are custom — but they must be **assembled from shadcn primitives** (`Button`, `Badge`, `Card`, `NavigationMenu`, `Sheet`, …), never from raw `<button>`/`<input>`/`<div role=…>`.

## This project's shadcn setup (verified with `shadcn info` v4.24.1)

- `components.json`: style **`base-maia`**, base **`base`** → components are built on **Base UI (`@base-ui/react`), not Radix**. Docs and snippets written for Radix are wrong here (see "Base UI rules").
- Icons: **hugeicons** (`@hugeicons/react` + `@hugeicons/core-free-icons`) — not lucide.
- Tailwind v4; CSS file `src/app/globals.css`; `cssVariables: true`. Aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/lib`, `@/hooks`.
- `cn` is the `cn` package (compiled class merging). Installed registry files import it as `from "cn"`; your own code imports `from "@/lib/utils"`, which re-exports it — both work, use the alias in new code. Don't add `clsx`/`tailwind-merge`.
- Installed so far: only `button` — run `ls src/components/ui` for the current list; never assume something is installed.
- Only the default `@shadcn` registry is configured (`registries: {}`).

## Workflow — do these in order, every time

1. **Inventory.** `ls src/components/ui`. If the primitive is already there, use it and skip to step 5.
2. **Search the registry.** Use the MCP tools (below). Search by the *need*, then by likely names (e.g. "toggle", "button group", "select", "navigation"). Check `ui`, `block` and `example` results.
3. **Inspect.** `view_items_in_registries` for the item's files/props, and `get_item_examples_from_registries` for real usage code (queries like `card-demo`, `select example`). Read the example before writing usage — Base UI APIs differ from Radix.
4. **Install with the CLI, never by hand-copying.** `get_add_command_for_items` returns the command; run it with the project's package manager (`pnpm dlx shadcn@latest add <item>` or `pnpm exec shadcn add <item>`). Preview first with `--dry-run` if unsure. The CLI writes to `src/components/ui/`, installs dependencies, and rewrites icon imports to hugeicons. Add several items in one command. Use `--overwrite` only when the user wants an item reset.
5. **Compose.** Use the items in the section/page (props, `variant`, `size`, `className`). Style with semantic tokens (`bg-primary`, `bg-muted`, `text-muted-foreground`, and the site tokens like `bg-blush`, `font-serif`) — never hardcoded colours or fonts.
6. **Audit.** Call `get_audit_checklist` after adding components, then `npx tsc --noEmit` and `pnpm build`.

Only if steps 2–3 find nothing that covers the need, go to "Custom components".

## The MCP server

`.mcp.json` registers a server named `shadcn` (`npx shadcn@latest mcp`). In Claude Code its tools appear as `mcp__shadcn__<tool>`; they are (from the installed package):

| Tool | Use |
|---|---|
| `get_project_registries` | which registries are configured |
| `list_items_in_registries` | browse items (`registries`, `types`, `limit`, `offset`) |
| `search_items_in_registries` | fuzzy search (`query`, optional `registries`, `types`) |
| `view_items_in_registries` | full item details/files; names need the prefix, e.g. `@shadcn/card` |
| `get_item_examples_from_registries` | demo code, e.g. `accordion-demo`, `example-booking-form` |
| `get_add_command_for_items` | the exact CLI `add` command |
| `get_audit_checklist` | post-install checklist |

If these tools aren't available in your session, say so, then use the CLI fallback — it gives the same information and is not a reason to hand-write a component:

```bash
pnpm exec shadcn search @shadcn -q "<need>"      # = search_items_in_registries   (alias: list)
pnpm exec shadcn view @shadcn/<item>             # = view_items_in_registries
pnpm exec shadcn docs <component>                # docs + example URLs (Base UI variant)
pnpm exec shadcn add <item> [--dry-run|--view]   # install / preview
pnpm exec shadcn info                            # project config, as above
```

**Known problem on the author's machine:** `npx shadcn@latest …` crashes with `Cannot find module …/.npm/_npx/…/ip-address/…` (a corrupted npx cache), which is also the command `.mcp.json` uses to start the MCP server, so the server may fail to connect. The project-local binary (`pnpm exec shadcn …`, i.e. `node_modules/.bin/shadcn`) works, and `node_modules/.bin/shadcn mcp` starts the server fine. Don't "fix" this by editing `.mcp.json` or deleting caches unasked — tell the user and offer: clear the broken `~/.npm/_npx/<hash>` folder, or point `.mcp.json` at the local binary.

## Base UI rules (this is not the Radix version)

- **No `asChild`.** Base UI uses a `render` prop for composition: `<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>`.
- **Links that look like buttons: do not use `<Button render={<a />}>`** — Base UI's `Button` forces `role="button"`, which breaks the link's semantics. Use the exported `buttonVariants` on a plain `<a>` (or Next's `<Link>`): `<a href="…" className={buttonVariants({ variant: "outline" })}>Get in touch</a>`. This is the pattern from the shadcn Button docs; actions that aren't navigation (submit, copy, toggle) use `<Button>`.
- Never import from `@radix-ui/*`. Primitives come from `@base-ui/react/<name>`, wrapped by the installed `components/ui/<name>.tsx`.
- Icons: `import { HugeiconsIcon } from "@hugeicons/react"` and `import { ArrowDown01Icon } from "@hugeicons/core-free-icons"`, used as `<HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} />`. Docs snippets show lucide (`<ArrowUpIcon />`) — translate them; search icon names in `@hugeicons/core-free-icons`.
- **Selected/pressed state comes from `aria-pressed` / `data-pressed`, not `data-[state=on]`.** Some registry files still contain Radix-style selectors (the installed `toggle-group` has `data-[state=on]:bg-muted`, which never matches under Base UI); the working selector is `aria-pressed:` (the `toggle` variants already use it). Read installed files once after `add`, and when the design needs a different selected look, override with `aria-pressed:` utilities in `className` (e.g. `aria-pressed:bg-primary aria-pressed:text-primary-foreground`) — use tokens, since `--primary` is dark brown in light mode but light peach in dark mode.
- **Base UI values are arrays.** `ToggleGroup` is single-select by default (`multiple` is false) but `value` / `onValueChange` use arrays: `value={[day]}`, `onValueChange={(v) => …v[0]}`. Clicking the active chip emits an empty array; whether "nothing selected" is allowed is a product choice (the appointment form starts with nothing selected and disables Send until a day and time are chosen) — don't silently block deselection.
- Tailwind v4 buttons use `cursor: default`; if the design needs pointer cursors, add the base-layer rule from the Button docs to `globals.css` once, don't override per component.
- Keep the project's existing look when composing: border radius, spacing and variants come from the installed component (`rounded-4xl` pills on Button, etc.). Change appearance through `variant`/`size`/`className`, not by forking the file.

## Editing installed components

Files in `src/components/ui/` are the registry's output. Prefer composing or wrapping over editing them. If the design genuinely needs a new variant (e.g. a `soft` Button variant for the pastel cards), add it to the component's `cva` variants in place — small, additive, using theme tokens — and mention it in your summary so a later `add --overwrite` isn't a surprise. Don't restyle by editing several unrelated ui files.

## Custom components (only when the registry has nothing)

Before writing one, you must have searched (step 2) and looked at examples (step 3), and be able to say what you searched for. Then:

- Put it in `src/components/` (e.g. `src/components/flower-icon.tsx`), **never in `src/components/ui/`** — that folder belongs to the CLI so `shadcn add` can manage it.
- Build it **from shadcn primitives** wherever any part of it has one (Card for a surface, Badge for a pill, Button for an action, Toggle/ToggleGroup for selectable chips). Genuinely custom parts are things like decorative ornaments, bespoke layouts, and the section compositions themselves.
- Use theme tokens and the `cn` helper; follow shadcn's file conventions (`data-slot`, `cva` for variants, `React.ComponentProps<…>` typing, no default export).
- Section components follow the Payload skill: data arrives as block props (see `payload-cms-content`). That skill decides *where the content comes from*; this one decides *what the markup is built from*. Both apply to every section.
- In your final summary list (a) shadcn items you installed, and (b) each custom component with one line on why no registry item fit.

## Don'ts

- Don't hand-write a primitive the registry has (button, input, select, textarea, label, checkbox, switch, tabs, accordion, dialog, sheet, tooltip, popover, dropdown, table, badge, card, separator, avatar, toggle, toggle-group, …).
- Don't copy component source from docs or another repo into the project; install it with the CLI.
- Don't add third-party registries (`components.json` → `registries`) or install items from unknown namespaces without asking the user — registry items are code that runs in the site.
- Don't pull in another component library or CSS-in-JS for something shadcn covers.
- Don't use raw `<button>`, `<input>`, `<select>` or hand-made modals/menus in sections.

## Reference

`references/site-ui-map.md` — which registry items this site's designed UI should use, and which parts are expected to be custom. Read it before building any of the site's sections.
