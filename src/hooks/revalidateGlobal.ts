import type { GlobalAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

/**
 * Busts the cached read of a global (tag `global_<slug>`, used by `getGlobal` from Phase 5).
 * Skipped when `context.disableRevalidate` is set (seed scripts run outside a Next.js request).
 */
export const revalidateGlobal =
  (slug: string): GlobalAfterChangeHook =>
  ({ doc, req: { payload, context } }) => {
    if (!context.disableRevalidate) {
      payload.logger.info(`Revalidating global: ${slug}`)
      revalidateTag(`global_${slug}`, 'max')
    }
    return doc
  }
