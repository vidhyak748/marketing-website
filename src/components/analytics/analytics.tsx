import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'
import { draftMode } from 'next/headers'

import { GOOGLE_TAG_ID_PATTERN, consentDefaultsScript, googleTagKind } from '@/lib/analytics'
import { getGlobal } from '@/utilities/getGlobal'

import { ConsentBanner } from './consent-banner'

/** The Google tag ID (G-… or GTM-…) from Site settings, or null when analytics is off (no ID, local dev or an editor's preview). */
export async function getAnalyticsId(): Promise<string | null> {
  if (process.env.NODE_ENV !== 'production') return null
  const { isEnabled: draft } = await draftMode()
  if (draft) return null
  const settings = await getGlobal('siteSettings')
  const id = settings.analytics?.googleAnalyticsId?.trim()
  return id && GOOGLE_TAG_ID_PATTERN.test(id) ? id : null
}

/**
 * Google Analytics 4 (directly, or through a Tag Manager container) with Consent Mode v2: the consent defaults run
 * first (inline, before the Google tag), then the official Next.js loader, then the cookie banner.
 * Renders nothing while analytics is off.
 */
export async function Analytics() {
  const tagId = await getAnalyticsId()
  if (!tagId) return null
  const kind = googleTagKind(tagId)
  const { analytics } = await getGlobal('siteSettings')
  if (!analytics) return null

  return (
    <>
      <script id="ga-consent-defaults" dangerouslySetInnerHTML={{ __html: consentDefaultsScript(kind) }} />
      {kind === 'gtm' ? <GoogleTagManager gtmId={tagId} /> : <GoogleAnalytics gaId={tagId} />}
      <ConsentBanner text={analytics.bannerText} acceptLabel={analytics.acceptLabel} declineLabel={analytics.declineLabel} />
    </>
  )
}
