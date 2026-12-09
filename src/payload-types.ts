/**
 * Hand-mirrored stand-in for `payload generate:types` output.
 * Keep the shapes identical to what Payload would generate so that
 * `import type { ... } from '@/payload-types'` keeps working once this file
 * is overwritten by the generated one.
 */

export type Tone = 'blush' | 'sand' | 'coral' | 'apricot'

export interface Config {
  globals: {
    header: Header
  }
}

export interface SectionHeading {
  eyebrow?: string | null
  before: string
  emphasis: string
  after?: string | null
  description?: string | null
}

/** Link group without button appearance (nav items, header CTA). */
export interface PlainLinkField {
  type?: ('reference' | 'custom') | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages'
    value: string | Page
  } | null
  url?: string | null
  label: string
}

/** Link group with a button appearance (hero links). */
export interface LinkField extends PlainLinkField {
  appearance?: ('default' | 'outline') | null
}

/* ------------------------------ Hero tiles ------------------------------ */

export interface ApproachTileBlock {
  tags?:
    | {
        tag: string
        id?: string | null
      }[]
    | null
  eyebrow: string
  title: string
  id?: string | null
  blockName?: string | null
  blockType: 'approachTile'
}

export interface StatTileBlock {
  value: string
  label: string
  tone: Tone
  id?: string | null
  blockName?: string | null
  blockType: 'statTile'
}

export interface FeatureChipBlock {
  icon: 'flower' | 'heart'
  title: string
  text: string
  id?: string | null
  blockName?: string | null
  blockType: 'featureChip'
}

export interface QuoteTileBlock {
  text: string
  tone: Tone
  id?: string | null
  blockName?: string | null
  blockType: 'quoteTile'
}

export type HeroTile = ApproachTileBlock | StatTileBlock | FeatureChipBlock | QuoteTileBlock

/* --------------------------------- Pages -------------------------------- */

/**
 * Placeholder until the first `layout` block exists. Replace with the union of
 * block interfaces (e.g. `AreasOfSupportBlock | ServicesBlock`) when the first
 * section is added, and register it in `RenderBlocks.tsx`.
 */
export interface LayoutBlockPlaceholder {
  id?: string | null
  blockName?: string | null
  blockType: 'placeholder'
}

export interface Page {
  id: string
  title: string
  slug?: string | null
  hero: {
    type: 'none' | 'bento'
    badge?: string | null
    heading?: SectionHeading
    links?:
      | {
          link: LinkField
          id?: string | null
        }[]
      | null
    tiles?: HeroTile[] | null
  }
  layout: LayoutBlockPlaceholder[]
  meta?: {
    title?: string | null
    description?: string | null
  }
  publishedAt?: string | null
  updatedAt: string
  createdAt: string
  _status?: ('draft' | 'published') | null
}

/* -------------------------------- Globals ------------------------------- */

export interface Header {
  id: string
  brand: string
  navItems?:
    | {
        link: PlainLinkField
        id?: string | null
      }[]
    | null
  cta: PlainLinkField
  updatedAt?: string | null
  createdAt?: string | null
}
