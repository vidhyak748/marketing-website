'use client'

import * as React from 'react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import {
  OPEN_CONSENT_EVENT,
  readConsent,
  saveConsent,
  subscribeConsent,
  type ConsentChoice,
} from '@/lib/analytics'

type Props = { text: string; acceptLabel: string; declineLabel: string }

/** On the server the choice is unknown, so the banner never renders there (no flash for visitors who already chose). */
const serverSnapshot = () => 'unknown' as const

/**
 * Cookie banner: shown until the visitor chooses, and again whenever the footer's "Cookie settings" link is used.
 * Declining is as easy as accepting, and either choice is remembered on this device.
 */
export function ConsentBanner({ text, acceptLabel, declineLabel }: Props) {
  const choice = React.useSyncExternalStore(subscribeConsent, readConsent, serverSnapshot)
  const [reopened, setReopened] = React.useState(false)
  // Answered on this page view: keeps the banner closed even when storage is blocked (some private browsing modes).
  const [answered, setAnswered] = React.useState(false)

  React.useEffect(() => {
    const reopen = () => setReopened(true)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
  }, [])

  if (!reopened && (choice !== null || answered)) return null

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice)
    setAnswered(true)
    setReopened(false)
  }

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 flex justify-center sm:inset-x-6 sm:bottom-6">
      <Card
        role="region"
        aria-label="Cookie preferences"
        size="sm"
        className="w-full max-w-xl bg-cream shadow-lg ring-blush"
      >
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/80">{text}</p>
        </CardContent>
        <CardFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" className="w-full sm:w-auto" onClick={() => choose('denied')}>
            {declineLabel}
          </Button>
          <Button className="w-full sm:w-auto" onClick={() => choose('granted')}>
            {acceptLabel}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

/** Footer link that reopens the banner, so a visitor can change their choice at any time. */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <Button
      variant="link"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      {label}
    </Button>
  )
}
