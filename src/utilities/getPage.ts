import { home } from '@/content/home'
import type { Page } from '@/payload-types'

const fixtures: Record<string, Page> = { home }

/** Data seam. At Payload install: `getPayload({ config })` + `payload.find({ collection: 'pages', where: { slug } })`. */
export async function getPage(slug: string): Promise<Page | null> {
  return fixtures[slug] ?? null
}
