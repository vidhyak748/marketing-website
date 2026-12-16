/**
 * Google tag (Google Analytics 4 `G-…` or Google Tag Manager `GTM-…`) with Consent Mode v2 (advanced): the tag
 * always loads, every consent type starts `denied`
 * (cookie-free, anonymous pings only), and only `analytics_storage` is granted when the visitor accepts the banner.
 * Ad storage, ad user data and ad personalisation are never granted: the site runs no ads.
 */

/**
 * A GA4 Measurement ID ("G-AB12CD34EF") or a Tag Manager container ID ("GTM-AB12CD3").
 * Also guards the ID, which is written into an inline script.
 */
export const GOOGLE_TAG_ID_PATTERN = /^(G|GTM)-[A-Z0-9]{4,20}$/

/** `ga`: Google Analytics loaded directly (gtag.js). `gtm`: a Tag Manager container that holds the GA4 tags. */
export type GoogleTagKind = 'ga' | 'gtm'
export const googleTagKind = (id: string): GoogleTagKind => (id.startsWith('GTM-') ? 'gtm' : 'ga')

/** localStorage key holding the visitor's choice: "granted" or "denied". */
export const CONSENT_KEY = 'analytics-consent'

/** Window event that reopens the cookie banner (sent by the footer's "Cookie settings" link). */
export const OPEN_CONSENT_EVENT = 'open-cookie-settings'

/** Window event sent after the stored choice changes, so the banner re-reads it. */
const CONSENT_CHANGE_EVENT = 'analytics-consent-change'

export type ConsentChoice = 'granted' | 'denied'

/**
 * Inline script that must run before the Google tag: sets the consent defaults, restoring a returning visitor's
 * earlier choice so their first page view is measured correctly. `kind` tells `trackEvent` which event format to use.
 */
export const consentDefaultsScript = (kind: GoogleTagKind) => `
window.__googleTagKind = '${kind}';
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var c = null; try { c = localStorage.getItem('${CONSENT_KEY}'); } catch (e) {}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: c === 'granted' ? 'granted' : 'denied',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
`

type Gtag = (...args: unknown[]) => void
type TagWindow = { gtag?: Gtag; dataLayer?: unknown[]; __googleTagKind?: GoogleTagKind }
const tagWindow = (): TagWindow | undefined => (typeof window === 'undefined' ? undefined : (window as unknown as TagWindow))
const gtag = (): Gtag | undefined => tagWindow()?.gtag

export function readConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

/** Stores the visitor's choice and tells Google immediately. */
export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice)
  } catch {
    // Private mode or storage blocked: the choice still applies for this page view.
  }
  gtag()?.('consent', 'update', { analytics_storage: choice })
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
}

/** `useSyncExternalStore` subscription to the stored choice (this tab's changes and other tabs'). */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/**
 * Sends a GA4 event when analytics is on (a no-op otherwise). Never pass personal or health details
 * (names, concerns, message text): only the kind of action, e.g. `trackEvent('generate_lead', { method: 'whatsapp' })`.
 */
export function trackEvent(name: string, params?: Record<string, string | number>) {
  const w = tagWindow()
  if (!w?.__googleTagKind) return
  // Tag Manager reads `{ event, ...params }` objects (Custom Event triggers); gtag.js reads `gtag('event', …)`.
  if (w.__googleTagKind === 'gtm') w.dataLayer?.push({ event: name, ...params })
  else gtag()?.('event', name, params)
}
