import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUp02Icon, InformationCircleIcon } from '@hugeicons/core-free-icons'
import Image from 'next/image'

import { getAnalyticsId } from '@/components/analytics/analytics'
import { CookieSettingsButton } from '@/components/analytics/consent-banner'
import { Container } from '@/components/container'
import { Breathe } from '@/components/motion/float'
import { Reveal, RevealText } from '@/components/motion/reveal'
import type { PlainLinkField } from '@/payload-types'
import { getGlobal } from '@/utilities/getGlobal'
import { getLinkHref } from '@/utilities/getLinkHref'
import { getMedia } from '@/utilities/getMedia'

function toNavLink(link: PlainLinkField) {
  const href = getLinkHref(link)
  return href ? { label: link.label, href, newTab: link.newTab } : null
}

/** Wraps the helpline number inside the note in a `tel:` link; the rest stays plain text. */
function CrisisNote({ text, phone }: { text: string; phone?: string | null }) {
  const at = phone ? text.indexOf(phone) : -1
  if (!phone || at === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <a
        href={`tel:${phone.replace(/[^\d+]/g, '')}`}
        className="rounded-sm font-semibold text-foreground underline underline-offset-4 decoration-terracotta/60 outline-none hover:text-terracotta focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {phone}
      </a>
      {text.slice(at + phone.length)}
    </>
  )
}

const linkClass =
  'rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-terracotta focus-visible:ring-[3px] focus-visible:ring-ring/50'

export async function Footer() {
  const [footer, settings, analyticsId] = await Promise.all([getGlobal('footer'), getGlobal('siteSettings'), getAnalyticsId()])
  const cookieSettingsLabel = analyticsId ? settings.analytics?.settingsLabel : null
  const illustration = getMedia(footer.illustration)
  const year = new Date().getFullYear()
  const items = (footer.navItems ?? []).flatMap(({ link }) => toNavLink(link) ?? [])

  return (
    <footer className="border-t border-border bg-cream">
      <Container className="flex flex-col items-center pt-14 pb-8 text-center md:pt-16 lg:pt-20">
        {illustration?.url ? (
          // Rises in once, then "breathes" (slow 1 -> 1.03 scale) while it is on screen.
          <Breathe className="mb-6 md:mb-8">
            <Image
              src={illustration.url}
              alt=""
              aria-hidden="true"
              width={illustration.width ?? 637}
              height={illustration.height ?? 640}
              sizes="(min-width: 1024px) 224px, (min-width: 768px) 192px, 160px"
              className="pointer-events-none h-auto w-40 select-none md:w-48 lg:w-56"
          />
          </Breathe>
        ) : null}
        <p className="max-w-3xl font-serif text-[clamp(1.875rem,1rem+2.6vw,3.25rem)] leading-[1.12] text-balance italic">
          <RevealText text={footer.quote} margin="0px" stagger={0.035} />
        </p>

        <Reveal margin="0px" amount={0.1} y={16} className="mt-8 flex max-w-2xl items-start gap-3 rounded-2xl bg-blush/60 px-5 py-4 text-left md:mt-10">
          <HugeiconsIcon
            icon={InformationCircleIcon}
            size={20}
            strokeWidth={1.75}
            className="mt-0.5 shrink-0 text-terracotta"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-foreground/80">
            <CrisisNote text={footer.crisisNote} phone={footer.crisisPhone} />
          </p>
        </Reveal>

        {/* Pinned to the very end of the page, so no bottom margin on the trigger (it could never fire at max scroll). */}
        <Reveal
          margin="0px"
          amount={0.1}
          y={12}
          className="mt-12 flex w-full flex-col items-center gap-5 border-t border-border pt-6 md:mt-14 lg:flex-row lg:justify-between lg:gap-10"
        >
          <p className="text-sm text-muted-foreground text-pretty lg:text-left">
            {footer.copyright.replace('{year}', String(year))}
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:shrink-0">
            {items.map((item) => (
              <a
                key={item.href + item.label}
                href={item.href}
                target={item.newTab ? '_blank' : undefined}
                rel={item.newTab ? 'noopener noreferrer' : undefined}
                className={linkClass}
              >
                {item.label}
              </a>
            ))}
            <a href="#" className={`${linkClass} inline-flex items-center gap-1.5 font-medium text-foreground`}>
              {footer.backToTopLabel}
              <HugeiconsIcon icon={ArrowUp02Icon} size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            {cookieSettingsLabel ? (
              <CookieSettingsButton label={cookieSettingsLabel} className={`${linkClass} h-auto px-0 py-0 font-normal`} />
            ) : null}
          </nav>
        </Reveal>
      </Container>
    </footer>
  )
}
