'use client'

import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CheckmarkCircle02Icon, Copy01Icon, Mail01Icon } from '@hugeicons/core-free-icons'

import { Button, buttonVariants } from '@/components/ui/button'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const COPIED_MS = 2000

type Props = {
  label: string
  /** Text shown (and linked). */
  value: string
  /** `tel:` / `mailto:` target. */
  href: string
  /** Exact text placed on the clipboard. */
  copyText: string
  icon: 'phone' | 'mail'
  actionLabel: string
  copyLabel: string
  copiedLabel: string
}

/** One line of the contact ledger: label, large linked value, a primary action and a copy button. */
export function ContactRow({ label, value, href, copyText, icon, actionLabel, copyLabel, copiedLabel }: Props) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  // Conversion: which channel was used (phone or email), nothing else.
  const trackContact = () => trackEvent('contact', { method: icon === 'phone' ? 'phone' : 'email' })

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(copyText)
      setCopied(true)
      trackEvent('contact', { method: icon === 'phone' ? 'copy_phone' : 'copy_email' })
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), COPIED_MS)
    } catch {
      // Clipboard unavailable (insecure context or denied): the value itself is a selectable link, so just stay quiet.
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-col gap-5 py-7 md:max-lg:flex-row md:max-lg:items-center md:max-lg:justify-between lg:py-8">
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">{label}</p>
        <a
          href={href}
          onClick={trackContact}
          className="w-fit rounded-md text-lg leading-tight font-medium tracking-tight [overflow-wrap:anywhere] underline decoration-terracotta/0 decoration-1 underline-offset-[0.35em] transition-colors outline-none hover:text-terracotta hover:decoration-terracotta/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 min-[400px]:text-xl sm:text-2xl md:max-lg:text-2xl lg:text-3xl 2xl:text-4xl"
        >
          {value}
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a href={href} onClick={trackContact} className={cn(buttonVariants({ size: 'lg' }), 'px-5')}>
          <HugeiconsIcon icon={icon === 'phone' ? Call02Icon : Mail01Icon} strokeWidth={2} data-icon="inline-start" />
          {actionLabel}
        </a>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleCopy}
          className={cn('bg-transparent px-5', copied && 'border-primary/40')}
        >
          <HugeiconsIcon icon={copied ? CheckmarkCircle02Icon : Copy01Icon} strokeWidth={2} data-icon="inline-start" />
          {copied ? copiedLabel : copyLabel}
        </Button>
        {/* Polite announcement; the visible feedback is the button label. */}
        <p role="status" className="sr-only">
          {copied ? copiedLabel : ''}
        </p>
      </div>
    </div>
  )
}
