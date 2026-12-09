import { footer, header, siteSettings } from '@/content/globals'
import type { Config } from '@/payload-types'

type Globals = Config['globals']

const fixtures: Globals = { header, footer, siteSettings }

/** Data seam. At Payload install: `payload.findGlobal({ slug, depth })`. */
export async function getGlobal<K extends keyof Globals>(slug: K): Promise<Globals[K]> {
  return fixtures[slug]
}
