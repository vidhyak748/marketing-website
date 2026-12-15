import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Config } from '@/payload-types'

type Globals = Config['globals']

const queryGlobal = async <K extends keyof Globals>(slug: K): Promise<Globals[K]> => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug, depth: 1 }) as Promise<Globals[K]>
}

/** Data seam: a site-wide global (header, footer, site settings), cached until `revalidateTag('global_<slug>')` runs. */
export const getGlobal = cache(
  async <K extends keyof Globals>(slug: K): Promise<Globals[K]> =>
    unstable_cache(() => queryGlobal(slug), ['global', slug], { tags: [`global_${slug}`] })(),
)
