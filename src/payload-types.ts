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
    footer: Footer
    siteSettings: SiteSettings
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
  icon: 'flower' | 'heart' | 'language' | 'calendar'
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

/** Shaped like Payload's generated `Media` (the `media` upload collection). */
export interface Media {
  id: string
  alt: string
  url?: string | null
  width?: number | null
  height?: number | null
  updatedAt: string
  createdAt: string
}

export interface AboutMeBlock {
  /** DOM id for in-page links (defaults to "about"). */
  anchor?: string | null
  heading: SectionHeading
  paragraphs?:
    | {
        text: string
        id?: string | null
      }[]
    | null
  values?:
    | {
        label: string
        tone: Tone
        id?: string | null
      }[]
    | null
  image?: (string | null) | Media
  highlight?: {
    title?: string | null
    text?: string | null
  }
  id?: string | null
  blockName?: string | null
  blockType: 'aboutMe'
}

export interface AreasOfSupportBlock {
  /** DOM id for in-page links (defaults to "support"). */
  anchor?: string | null
  heading: SectionHeading
  items: {
    title: string
    icon:
      | 'anxiety'
      | 'mood'
      | 'relationship'
      | 'confidence'
      | 'behaviour'
      | 'adolescent'
      | 'transition'
      | 'growth'
    tone: Tone
    id?: string | null
  }[]
  cta?: {
    text?: string | null
    link: PlainLinkField
  }
  id?: string | null
  blockName?: string | null
  blockType: 'areasOfSupport'
}

export interface ServicesBlock {
  /** DOM id for in-page links (defaults to "services"). */
  anchor?: string | null
  heading: SectionHeading
  /** Decorative artwork behind the cards. */
  backgroundImage?: (string | null) | Media
  items: {
    title: string
    description: string
    icon: 'counselling' | 'support' | 'adolescent' | 'growth' | 'behaviour'
    tone: Tone
    featured?: boolean | null
    featuredLabel?: string | null
    id?: string | null
  }[]
  id?: string | null
  blockName?: string | null
  blockType: 'services'
}

export interface GettingStartedBlock {
  /** Optional DOM id for in-page links. */
  anchor?: string | null
  heading: SectionHeading
  steps: {
    title: string
    description: string
    id?: string | null
  }[]
  id?: string | null
  blockName?: string | null
  blockType: 'gettingStarted'
}

export type DayValue = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export interface SessionTimingsBlock {
  /** DOM id for in-page links (defaults to "sessions"). */
  anchor?: string | null
  heading: SectionHeading
  schedules: {
    /** Card title, e.g. "Weekdays". */
    label: string
    days: DayValue[]
    /** 24-hour clock, e.g. 19 for 7 PM. */
    startHour: number
    /** 24-hour clock; the last session ends here. */
    endHour: number
    slotMinutes: number
    /** Optional override of the derived "Monday to Friday · 3 sessions each evening" line. */
    note?: string | null
    tone: Tone
    id?: string | null
  }[]
  id?: string | null
  blockName?: string | null
  blockType: 'sessionTimings'
}

export interface AppointmentRequestBlock {
  /** DOM id for the card (defaults to "appointment"; the header CTA links to "#appointment"). */
  anchor?: string | null
  heading: SectionHeading
  labels: {
    dayLegend: string
    timeLegend: string
    timeHint: string
    aboutLegend: string
    nameLabel: string
    namePlaceholder: string
    sessionForLabel: string
    concernLabel: string
    languageLabel: string
    sendButton: string
    copyButton: string
    copiedButton: string
    helperText: string
  }
  messages: {
    dayRequired: string
    timeRequired: string
    nameRequired: string
    nameTooShort: string
    nameTooLong: string
    whatsappMissing: string
    copyFailed: string
  }
  sessionForOptions: {
    label: string
    value: string
    id?: string | null
  }[]
  concernOptions: string[]
  languageOptions: string[]
  /** Placeholders: {practitioner} {name} {day} {time} {for} {concern} {language}. */
  messageTemplate: string
  id?: string | null
  blockName?: string | null
  blockType: 'appointmentRequest'
}

export interface ContactBlock {
  /** DOM id for in-page links (defaults to "contact"; the header nav links to "#contact"). */
  anchor?: string | null
  heading: SectionHeading
  labels: {
    phoneLabel: string
    callAction: string
    copyPhoneAction: string
    emailLabel: string
    emailAction: string
    copyEmailAction: string
    copiedLabel: string
  }
  languages: {
    label: string
    value: string
    text?: string | null
  }
  id?: string | null
  blockName?: string | null
  blockType: 'contact'
}

/** Union of every block allowed in `Page['layout']`; extend as sections are added. */
export type LayoutBlock =
  | AboutMeBlock
  | AreasOfSupportBlock
  | ServicesBlock
  | GettingStartedBlock
  | SessionTimingsBlock
  | AppointmentRequestBlock
  | ContactBlock

export type HeroOrnamentPlacement = 'left' | 'topRight' | 'bottomRight'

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
    ornaments?:
      | {
          image: Media
          placement: HeroOrnamentPlacement
          id?: string | null
        }[]
      | null
    tiles?: HeroTile[] | null
  }
  layout: LayoutBlock[]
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
  /** Brand name shown in the header, e.g. "Unfolding Within". */
  brand: string
  /** Small line under the brand name, e.g. "by Vidhya K". */
  byline?: string | null
  /** Logo mark shown before the brand name (rendered as-is, never tinted). */
  logo?: (string | null) | Media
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

export interface Footer {
  id: string
  /** Decorative; rendered with empty alt. */
  illustration?: Media | null
  quote: string
  /** Plain text. If it contains `crisisPhone`, that number becomes a tel: link. */
  crisisNote: string
  crisisPhone?: string | null
  /** Placeholder: {year} (the current year, filled in by the component). */
  copyright: string
  navItems?:
    | {
        link: PlainLinkField
        id?: string | null
      }[]
    | null
  backToTopLabel: string
  updatedAt?: string | null
  createdAt?: string | null
}

export interface SiteSettings {
  id: string
  /** First name used in the request message and copy. */
  practitionerName: string
  /** International format, digits only (no "+"), e.g. "919800000000". Empty = WhatsApp booking disabled. */
  whatsappNumber?: string | null
  /** Shown and dialled as written, e.g. "+91 89210 09325". */
  phone?: string | null
  email?: string | null
  updatedAt?: string | null
  createdAt?: string | null
}
