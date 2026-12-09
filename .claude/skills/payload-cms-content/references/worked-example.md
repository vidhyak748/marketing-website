# Worked example: the first section in an empty project

This is the "Areas of support" section built by following the skill from scratch; `npx tsc --noEmit` and `pnpm build` passed with Payload uninstalled. The files were removed afterwards (nothing was asked to be built), so recreate them as shown when the first real section is requested. It shows the **bootstrap files** that the first section has to create, plus the per-section files. Later sections only add to them.

Contents: bootstrap files · per-section files · what to extend for the next section

## Bootstrap files (created once, by whichever section comes first)

**`src/payload-types.ts`** — hand-mirrored stand-in for generated types. `Page.layout` is the union of *all* block interfaces (extend it per section); `hero` is optional until a hero exists.
```ts
export type Tone = 'blush' | 'sand' | 'coral' | 'apricot'

export interface SectionHeading {
  eyebrow?: string | null
  before: string
  emphasis: string
  after?: string | null
  description?: string | null
}

export interface AreasOfSupportBlock {
  heading: SectionHeading
  items: { title: string; tone: Tone; id?: string | null }[]
  id?: string | null
  blockName?: string | null
  blockType: 'areasOfSupport'
}

export interface Page {
  id: string
  title: string
  slug?: string | null
  hero?: unknown            // replace with the real hero shape when a hero is built
  layout: AreasOfSupportBlock[]   // becomes (A | B | C)[] as blocks are added
  publishedAt?: string | null
  updatedAt: string
  createdAt: string
  _status?: 'draft' | 'published' | null
}
```

**`src/utilities/getPage.ts`** — the data seam. Fixed signature: `getPage(slug: string): Promise<Page | null>`; globals get a sibling `getGlobal(slug)` in `getGlobal.ts` with the same async shape. Routes call these and nothing else.
```ts
import { home } from '@/content/home'
import type { Page } from '@/payload-types'

const fixtures: Record<string, Page> = { home }

export async function getPage(slug: string): Promise<Page | null> {
  return fixtures[slug] ?? null   // at install: getPayload({ config }) + payload.find(...)
}
```

**`src/blocks/RenderBlocks.tsx`** — registry keyed by `blockType`.
```tsx
import type { Page } from '@/payload-types'
import { AreasOfSupportBlock } from '@/blocks/AreasOfSupport/Component'

const blockComponents = { areasOfSupport: AreasOfSupportBlock }

export function RenderBlocks({ blocks }: { blocks?: Page['layout'] | null }) {
  if (!blocks?.length) return null
  return <>{blocks.map((block, i) => {
    const Block = blockComponents[block.blockType]
    return Block ? <Block key={block.id ?? i} {...block} /> : null
  })}</>
}
```

**`src/fields/sectionHeading.ts`** — shared heading group, reused by every section (see `site-section-map.md`).
```ts
export const sectionHeading = {
  name: 'heading',
  type: 'group',
  interfaceName: 'SectionHeading',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'Small italic label above the heading.' } },
    { name: 'before', type: 'text', required: true },
    { name: 'emphasis', type: 'text', required: true, admin: { description: 'Rendered in the serif italic font.' } },
    { name: 'after', type: 'text' },
    { name: 'description', type: 'textarea' },
  ],
}
```

**`src/content/home.ts`** — `export const home: Page = { id: 'home', title: 'Home', slug: 'home', _status: 'published', createdAt, updatedAt, layout: [ { id: '…', blockType: 'areasOfSupport', heading: {…}, items: [ { id: 'anxiety', title: '…', tone: 'blush' }, … ] } ] }`. Give every block and list item a stable string `id`.

**`src/app/page.tsx`** — `const page = await getPage('home'); if (!page) notFound(); return <main className="flex-1"><RenderBlocks blocks={page.layout} /></main>`.

## Per-section files

**`src/blocks/AreasOfSupport/config.ts`** — plain object, real Payload syntax, includes a `select` field:
```ts
import { sectionHeading } from '@/fields/sectionHeading'

export const AreasOfSupport = {
  slug: 'areasOfSupport',
  interfaceName: 'AreasOfSupportBlock',
  labels: { singular: 'Areas of Support', plural: 'Areas of Support' },
  fields: [
    sectionHeading,
    {
      name: 'items', type: 'array', minRows: 1, admin: { initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'tone', type: 'select', required: true, defaultValue: 'blush',
          options: [{ label: 'Blush', value: 'blush' }, { label: 'Sand', value: 'sand' },
                    { label: 'Coral', value: 'coral' }, { label: 'Apricot', value: 'apricot' }] },
      ],
    },
  ],
}
```

**`src/blocks/AreasOfSupport/Component.tsx`** — server component; props are the generated-type interface; tokens only.
- Tone → class through a lookup with **full literal class names** (`{ blush: 'bg-blush', … }`), never string interpolation, or Tailwind can't see them.
- Heading: `{heading.before}{' '}<em className="font-serif font-normal italic">{heading.emphasis}</em>{heading.after ? <> {heading.after}</> : null}` — **fixture strings carry no leading/trailing spaces; the component supplies the spaces** between `before`, `emphasis` and `after`.
- Eyebrow `font-serif italic text-terracotta`; list numbering from index: `String(i + 1).padStart(2, '0')`; list keys `item.id ?? i`.
- Decorative ornaments (the flower) live in the component, not in the data.

## What to extend for the next section
1. Add its interface to `payload-types.ts` and add it to the `Page['layout']` union.
2. Register `blockType` → component in `RenderBlocks.tsx`.
3. Append the block to the fixture in `content/home.ts`.
4. Create `config.ts` + `Component.tsx` in `src/blocks/<Name>/`.
