import { daysLabel, timeRange } from '@/lib/schedule'
import { absoluteUrl } from '@/lib/site-url'
import type { Page } from '@/payload-types'
import { getGlobal } from '@/utilities/getGlobal'
import { getPage } from '@/utilities/getPage'

// Built from the CMS and cached like the pages: publishing the home page or saving a global refreshes it.
export const dynamic = 'force-static'

type Block = Page['layout'][number]
type BlockOf<T extends Block['blockType']> = Extract<Block, { blockType: T }>
const findBlock = <T extends Block['blockType']>(page: Page, type: T) =>
  page.layout?.find((block): block is BlockOf<T> => block.blockType === type)

const list = (items: (string | null | undefined)[]) =>
  items
    .filter(Boolean)
    .map((item) => `- ${item}`)
    .join('\n')

const section = (title: string, body: string) => (body.trim() ? `## ${title}\n\n${body.trim()}\n` : '')

/**
 * /llms.txt (llmstxt.org): a plain Markdown summary of the practice for AI assistants and answer engines,
 * generated from the same CMS content as the home page so it never drifts from the site.
 */
export async function GET() {
  const [page, settings, footer] = await Promise.all([
    getPage('home'),
    getGlobal('siteSettings'),
    getGlobal('footer'),
  ])
  if (!page) return new Response('Not found', { status: 404 })

  const seo = settings.seo ?? {}
  const name = seo.businessName || seo.fullName || 'Unfolding Within'
  const languages = seo.languages?.length ? seo.languages.join(' and ') : null
  const where = [seo.region, seo.countryCode === 'IN' ? 'India' : seo.countryCode].filter(Boolean).join(', ')
  const home = absoluteUrl('/')

  const about = findBlock(page, 'aboutMe')
  const areas = findBlock(page, 'areasOfSupport')
  const services = findBlock(page, 'services')
  const timings = findBlock(page, 'sessionTimings')
  const appointment = findBlock(page, 'appointmentRequest')

  const summary = [
    seo.fullName && seo.jobTitle ? `${seo.fullName} is a ${seo.jobTitle}${seo.qualification ? ` (${seo.qualification})` : ''}` : null,
    where ? `based in ${where}` : null,
  ]
    .filter(Boolean)
    .join(', ')

  // The hero's feature chips ("Online sessions", "One-to-one", "Adolescents & adults", ...); languages if none mention them.
  const chips = (page.hero?.tiles ?? []).flatMap((tile) => (tile.blockType === 'featureChip' && tile.title ? [tile.title] : []))
  const practice = list([
    ...chips,
    languages && !chips.some((chip) => seo.languages?.some((lang) => chip.includes(lang))) ? `Languages: ${languages}` : null,
  ])

  const hours = list(
    (timings?.schedules ?? []).map((s) => `${s.label}: ${daysLabel(s.days)}, ${timeRange(s)} (India Standard Time)`),
  )

  const phone = settings.phone
  const whatsapp = settings.whatsappNumber?.replace(/\D/g, '')
  const contact = list([
    appointment?.heading?.description ?? null,
    whatsapp ? `WhatsApp: https://wa.me/${whatsapp}` : null,
    phone ? `Phone: ${phone}` : null,
    settings.email ? `Email: ${settings.email}` : null,
    `Appointment request form: ${home}/#appointment`,
  ])

  const profiles = list((seo.profiles ?? []).map((p) => `[${p.label}](${p.url})`))

  const text = [
    `# ${name}\n`,
    page.meta?.description ? `> ${page.meta.description}\n` : '',
    summary ? `${summary}.\n` : '',
    section('About', (about?.paragraphs ?? []).map((p) => p.text).join('\n\n')),
    section('Areas of support', [areas?.heading?.description, list((areas?.items ?? []).map((i) => i.title))].filter(Boolean).join('\n\n')),
    section('Services', list((services?.items ?? []).map((i) => i.title))),
    section('How sessions work', practice),
    section('Session hours', hours),
    section('Booking and contact', contact),
    section('Profiles', profiles),
    section('Important', footer.crisisNote),
    section('Website', list([`[Home](${home}): about, areas of support, services, session hours, booking and contact`])),
  ]
    .filter(Boolean)
    .join('\n')

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
