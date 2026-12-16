import { dayOptions, parseTime } from '@/lib/schedule'
import { absoluteUrl } from '@/lib/site-url'
import type { Header, Media, Page, SiteSetting } from '@/payload-types'

import { getMedia } from './getMedia'

type Block = Page['layout'][number]
type BlockOf<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const findBlock = <T extends Block['blockType']>(page: Page, type: T) =>
  page.layout?.find((block): block is BlockOf<T> => block.blockType === type)

const imageUrl = (media: Media | null) => (media?.url ? absoluteUrl(media.url) : undefined)

/** "24:00" is not a valid schema.org time; the end of the day is written as 23:59. */
const schemaTime = (time: string) => (parseTime(time) >= 24 * 60 ? '23:59' : time)

const countryNames: Record<string, string> = { IN: 'India' }

/**
 * JSON-LD for the home page: the practice (a `MedicalBusiness`, since schema.org has no psychologist type), the
 * psychologist (`Person`) and the website, linked by `@id`. Everything comes from the CMS: Site settings → SEO & Google,
 * the header logo, the About me portrait, the Areas of support titles and the Session timings.
 * No address beyond region and country is published, and no ratings are claimed.
 */
export function buildHomeStructuredData({
  page,
  settings,
  header,
}: {
  page: Page
  settings: SiteSetting
  header: Header
}) {
  const seo = settings.seo ?? {}
  const home = absoluteUrl('/')
  const ids = { practice: `${home}/#practice`, person: `${home}/#person`, website: `${home}/#website` }

  const name = seo.businessName || header.brand
  const languages = seo.languages?.length ? seo.languages : undefined
  const country = seo.countryCode?.toUpperCase() || undefined
  const sameAs = seo.profiles?.map((p) => p.url).filter(Boolean)

  const about = findBlock(page, 'aboutMe')
  const portrait = imageUrl(getMedia(about?.image))
  const logo = imageUrl(getMedia(header.logo))

  const concerns = findBlock(page, 'areasOfSupport')?.items?.map((item) => item.title)
  const services = findBlock(page, 'services')?.items?.map((item) => item.title)
  const knowsAbout = [...(services ?? []), ...(concerns ?? [])]

  // One row per schedule: Mon–Fri 11:00–19:00, Sat–Sun 11:00–22:00 and so on.
  const openingHours = findBlock(page, 'sessionTimings')?.schedules?.map((schedule) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: schedule.days.map((day) => `https://schema.org/${dayOptions.find((d) => d.value === day)?.label}`),
    opens: schemaTime(schedule.startTime),
    closes: schemaTime(schedule.endTime),
  }))

  const areaServed = [
    seo.region && { '@type': 'State', name: seo.region },
    country && { '@type': 'Country', name: countryNames[country] ?? country },
  ].filter(Boolean)

  const practice = {
    '@type': 'MedicalBusiness',
    '@id': ids.practice,
    name,
    url: home,
    description: page.meta?.description || undefined,
    image: portrait ?? logo,
    logo,
    telephone: settings.phone?.replace(/\s+/g, '') || undefined,
    email: settings.email || undefined,
    address:
      seo.region || country
        ? { '@type': 'PostalAddress', addressRegion: seo.region || undefined, addressCountry: country }
        : undefined,
    areaServed: areaServed.length ? areaServed : undefined,
    knowsLanguage: languages,
    knowsAbout: knowsAbout.length ? knowsAbout : undefined,
    openingHoursSpecification: openingHours?.length ? openingHours : undefined,
    founder: { '@id': ids.person },
    sameAs: sameAs?.length ? sameAs : undefined,
  }

  const person = {
    '@type': 'Person',
    '@id': ids.person,
    name: seo.fullName || undefined,
    jobTitle: seo.jobTitle || undefined,
    url: home,
    image: portrait,
    worksFor: { '@id': ids.practice },
    knowsLanguage: languages,
    knowsAbout: concerns?.length ? concerns : undefined,
    hasCredential: seo.qualification
      ? { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: seo.qualification }
      : undefined,
  }

  const website = {
    '@type': 'WebSite',
    '@id': ids.website,
    url: home,
    name,
    inLanguage: 'en-IN',
    publisher: { '@id': ids.practice },
  }

  return { '@context': 'https://schema.org', '@graph': [practice, person, website] }
}

/** Serialises JSON-LD for a <script> tag; `<` is escaped so CMS text cannot close the tag (per the Next.js JSON-LD guide). */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
