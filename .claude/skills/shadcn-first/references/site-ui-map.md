# Site UI → shadcn items

Derived from the four design screenshots (hero, areas of support, services + getting started, session timings + appointment request). Item names were confirmed to exist in the `@shadcn` registry with `shadcn search` (v4.24.1); still run the workflow in `../SKILL.md` — check props/examples before using, and re-search if this list looks stale. This is guidance, not a spec: if search shows a better fit, use it.

Registry types: `ui` (primitives), `example` (demo code to adapt), `block` (page-level compositions, mostly login/signup/sidebar/dashboard — none are marketing sections), `font`, `hook`, `lib`.

| Design element | Use | Notes |
|---|---|---|
| "Book an appointment" (dark pill), "Get in touch" (outline), "Send request on WhatsApp", "Copy request" | `button` (installed) — `variant` default / outline | Navigation CTAs ("Book an appointment", "Get in touch") are links: `<a>`/`<Link>` with `buttonVariants(...)`, not `<Button render={<a/>}>`. Real actions (send, copy) use `<Button>`. Disabled state for "Send request" before day/time chosen. |
| Hero facts row (icon pebble + title + line) and closing statement (approach + quote) | custom composition; `badge` (outline) for optional approach tags | Deliberately **no `card`**: the client disliked the box look (2026-12-11). Plain `ul` of facts with an organic tinted icon pebble, then centred serif statement text. `src/heros/BentoHero/{FactItem,FeatureChip,StatTile,ApproachTile,QuoteTile}.tsx`. |
| Practitioner badge pill, optional hero approach tag pills, "Core approach" tag | `badge` | Outline vs filled = `variant`. |
| Service cards, timing cards (Weekdays / Weekends), appointment panel, hero info chips | `card` | Tone backgrounds (`bg-blush` etc.) via `className` from the tone map; don't fork Card. |
| Day chips (Monday…Sunday), time-slot chips | `toggle-group` (single selection) — see `toggle-group-example` | Selected state = `aria-pressed:bg-primary aria-pressed:text-primary-foreground` (the registry default is muted and has a dead Radix selector — see SKILL.md). `value` is an array. Client component (`"use client"`) that receives day names and available hours as props; keep value ↔ block data (`days`) in sync. |
| Weekday dots (M T W T F S S) in the timing cards | custom small component | Purely presentational; build on `badge` or a styled span with tokens if no primitive fits. |
| Your name | `input` + `label` (or `field` for label/description/error layout) | `field` is in the registry; check its example for the form layout. |
| Session is for / Main concern / Preferred language | `select` (Base UI select with styled trigger) or `native-select` | Options come from block data. Prefer `select` unless mobile native pickers are wanted — ask if unclear. |
| Header navigation (desktop) | `navigation-menu` | Items from the `header` global. |
| Mobile menu | `sheet` (+ `button`) | |
| Separators / dividers | `separator` | |
| Footer | custom composition of text/links with `button`/`separator` | No registry footer exists. |
| Decorative flowers / asterisk ornaments | custom `src/components/flower-icon.tsx` etc. | Purely decorative SVG, `aria-hidden`. No registry equivalent. |
| FAQ / expandable content, if added later | `accordion` | |
| Toast after "Copy request" | `sonner` | Confirm with the user before adding a toast system. |

## Likely install set for the first pass
`card badge toggle-group input label select separator` (+ `field`, `navigation-menu`, `sheet`, `sonner` when those parts are built). Install each with one `shadcn add` and review the generated files once — they are Base UI-based.

## Expected custom components (everything else should be registry-based)
1. Section compositions (hero, areas of support, services, getting started, session timings, appointment request) — built from the primitives above; data from Payload-shaped block props.
2. Decorative ornaments (flower/asterisk SVGs).
3. Weekday dots, if no primitive fits.
