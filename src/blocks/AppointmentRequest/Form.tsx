'use client'

import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkCircle02Icon, Copy01Icon, MessageCircleIcon } from '@hugeicons/core-free-icons'

import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { trackEvent } from '@/lib/analytics'
import type { DayValue, Slot } from '@/lib/schedule'
import { cn } from '@/lib/utils'
import type { AppointmentRequestBlock } from '@/payload-types'

type Props = {
  days: { value: DayValue; label: string }[]
  slotsByDay: Record<DayValue, Slot[]>
  labels: AppointmentRequestBlock['labels']
  messages: AppointmentRequestBlock['messages']
  sessionForOptions: { label: string; value: string }[]
  concernOptions: string[]
  languageOptions: string[]
  messageTemplate: string
  practitionerName: string
  whatsappNumber: string
}

type Errors = { day?: string; time?: string; name?: string }
type Notice = { kind: 'whatsapp' | 'copy'; text: string } | null

const NAME_MIN = 2
const NAME_MAX = 60
const COPIED_MS = 2000

/** Pill look for the day and time choices: outlined when idle, filled espresso when chosen. */
const pillClass =
  'bg-background px-4 hover:bg-blush hover:text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/90 aria-pressed:hover:text-primary-foreground'

/** Fast (<= 250ms) fade + small rise for time pills when a day is chosen; CSS-only, so the buttons are live from frame one. */
const pillEnterClass =
  'animate-in fade-in-0 slide-in-from-bottom-1 duration-200 ease-out fill-mode-backwards motion-reduce:animate-none'

function fillTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)
}

export function AppointmentForm({
  days,
  slotsByDay,
  labels,
  messages,
  sessionForOptions,
  concernOptions,
  languageOptions,
  messageTemplate,
  practitionerName,
  whatsappNumber,
}: Props) {
  const uid = React.useId()
  const [day, setDay] = React.useState<DayValue | ''>('')
  const [time, setTime] = React.useState('')
  const [name, setName] = React.useState('')
  const [sessionFor, setSessionFor] = React.useState(sessionForOptions[0]?.value ?? '')
  const [concern, setConcern] = React.useState(concernOptions[0] ?? '')
  const [language, setLanguage] = React.useState(languageOptions[0] ?? '')
  const [attempted, setAttempted] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [notice, setNotice] = React.useState<Notice>(null)
  const [fallbackText, setFallbackText] = React.useState('')

  const dayGroupRef = React.useRef<HTMLDivElement>(null)
  const timeGroupRef = React.useRef<HTMLDivElement>(null)
  const nameRef = React.useRef<HTMLInputElement>(null)
  const copiedTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  React.useEffect(() => () => clearTimeout(copiedTimer.current), [])

  const timeSlots = day ? (slotsByDay[day] ?? []) : []

  const trimmedName = name.trim()
  const errors: Errors = {}
  if (!day) errors.day = messages.dayRequired
  // The time group only exists once a day is chosen, so the time error waits for it.
  else if (!timeSlots.some((slot) => slot.value === time)) errors.time = messages.timeRequired
  if (trimmedName.length === 0) errors.name = messages.nameRequired
  else if (trimmedName.length < NAME_MIN) errors.name = messages.nameTooShort
  else if (trimmedName.length > NAME_MAX) errors.name = messages.nameTooLong
  // After the first attempt, errors follow the current values, so they clear as soon as a field is fixed.
  const shown: Errors = attempted ? errors : {}

  const dayErrorId = `${uid}-day-error`
  const timeErrorId = `${uid}-time-error`
  const nameErrorId = `${uid}-name-error`

  function buildMessage() {
    return fillTemplate(messageTemplate, {
      practitioner: practitionerName,
      name: trimmedName,
      day: days.find((d) => d.value === day)?.label ?? '',
      time: timeSlots.find((slot) => slot.value === time)?.label ?? '',
      for: sessionForOptions.find((o) => o.value === sessionFor)?.label ?? '',
      concern,
      language,
    })
  }

  /** Marks the form as attempted, moves focus to the first invalid control and returns whether it is valid. */
  function check() {
    setAttempted(true)
    setNotice(null)
    setFallbackText('')
    if (errors.day) dayGroupRef.current?.querySelector<HTMLElement>('button')?.focus()
    else if (errors.time) timeGroupRef.current?.querySelector<HTMLElement>('button')?.focus()
    else if (errors.name) nameRef.current?.focus()
    return Object.keys(errors).length === 0
  }

  function handleSend(event: React.FormEvent) {
    event.preventDefault()
    if (!check()) return
    const digits = whatsappNumber.replace(/\D/g, '')
    if (!digits) {
      setNotice({ kind: 'whatsapp', text: messages.whatsappMissing })
      return
    }
    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(buildMessage())}`, '_blank', 'noopener,noreferrer')
    // Conversion: only the channel is sent, never the name, concern or chosen slot.
    trackEvent('generate_lead', { method: 'whatsapp' })
  }

  async function handleCopy() {
    if (!check()) return
    const text = buildMessage()
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      trackEvent('generate_lead', { method: 'copy_request' })
      clearTimeout(copiedTimer.current)
      copiedTimer.current = setTimeout(() => setCopied(false), COPIED_MS)
    } catch {
      setCopied(false)
      setFallbackText(text)
      setNotice({ kind: 'copy', text: messages.copyFailed })
    }
  }

  function handleDayChange(next: DayValue) {
    setDay(next)
    // Keep the chosen time only if the new day offers it too.
    if (!(slotsByDay[next] ?? []).some((slot) => slot.value === time)) setTime('')
  }

  return (
    <form noValidate onSubmit={handleSend} className="flex flex-col gap-8">
      <FieldSet className="gap-0">
        <FieldLegend>{labels.dayLegend}</FieldLegend>
        <ToggleGroup
          ref={dayGroupRef}
          aria-label={labels.dayLegend}
          aria-invalid={shown.day ? true : undefined}
          aria-describedby={shown.day ? dayErrorId : undefined}
          value={day ? [day] : []}
          // Radio behaviour: pressing the chosen day again keeps it chosen.
          onValueChange={(value) => {
            if (value[0]) handleDayChange(value[0] as DayValue)
          }}
          variant="outline"
          size="lg"
          spacing={2}
          className="w-full flex-wrap"
        >
          {days.map((d) => (
            <ToggleGroupItem key={d.value} value={d.value} className={pillClass}>
              {d.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <FieldError id={dayErrorId} className="mt-2">
          {shown.day}
        </FieldError>
      </FieldSet>

      <FieldSet className="gap-0">
        <FieldLegend>{labels.timeLegend}</FieldLegend>
        {day ? (
          <ToggleGroup
            // Keyed by day so the pills re-enter (quick stagger) each time a different day is chosen.
            key={day}
            ref={timeGroupRef}
            aria-label={labels.timeLegend}
            aria-invalid={shown.time ? true : undefined}
            aria-describedby={shown.time ? timeErrorId : undefined}
            value={time ? [time] : []}
            onValueChange={(value) => {
              if (value[0]) setTime(value[0])
            }}
            variant="outline"
            size="lg"
            spacing={2}
            className="w-full flex-wrap"
          >
            {timeSlots.map((slot, i) => (
              <ToggleGroupItem
                key={slot.value}
                value={slot.value}
                className={cn(pillClass, pillEnterClass)}
                style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}
              >
                {slot.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        ) : (
          <p className="flex h-10 items-center text-sm text-muted-foreground">{labels.timeHint}</p>
        )}
        <FieldError id={timeErrorId} className="mt-2">
          {shown.time}
        </FieldError>
      </FieldSet>

      <FieldSet className="gap-0">
        <FieldLegend>{labels.aboutLegend}</FieldLegend>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.35fr_1fr] [&>*]:min-w-0">
          <Field data-invalid={shown.name ? true : undefined} className="gap-2">
            <FieldLabel htmlFor={`${uid}-name`}>{labels.nameLabel}</FieldLabel>
            <Input
              ref={nameRef}
              id={`${uid}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={labels.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={shown.name ? true : undefined}
              aria-describedby={shown.name ? nameErrorId : undefined}
              className="h-11 bg-background px-4 text-base md:h-10 md:text-sm"
            />
            <FieldError id={nameErrorId}>{shown.name}</FieldError>
          </Field>

          <Field className="gap-2">
            <FieldLabel htmlFor={`${uid}-for`}>{labels.sessionForLabel}</FieldLabel>
            <SelectField id={`${uid}-for`} value={sessionFor} onChange={setSessionFor} options={sessionForOptions} />
          </Field>

          <Field className="gap-2">
            <FieldLabel htmlFor={`${uid}-concern`}>{labels.concernLabel}</FieldLabel>
            <SelectField
              id={`${uid}-concern`}
              value={concern}
              onChange={setConcern}
              options={concernOptions.map((o) => ({ value: o, label: o }))}
            />
          </Field>

          <Field className="gap-2">
            <FieldLabel htmlFor={`${uid}-language`}>{labels.languageLabel}</FieldLabel>
            <SelectField
              id={`${uid}-language`}
              value={language}
              onChange={setLanguage}
              options={languageOptions.map((o) => ({ value: o, label: o }))}
            />
          </Field>
        </div>
      </FieldSet>

      <div className="flex flex-col gap-3">
        {/* Helper sits left, actions right (primary rightmost) on lg+; on phones the
            primary stacks on top via flex-col-reverse while DOM/tab order stays Copy -> Send. */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <p className="order-last text-sm text-muted-foreground lg:order-none">{labels.helperText}</p>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleCopy}
              className={cn('h-11 w-full bg-background px-6 sm:w-auto md:h-10', copied && 'border-primary/40')}
            >
              <HugeiconsIcon
                icon={copied ? CheckmarkCircle02Icon : Copy01Icon}
                strokeWidth={2}
                data-icon="inline-start"
              />
              {copied ? labels.copiedButton : labels.copyButton}
            </Button>
            <Button type="submit" size="lg" className="h-11 w-full px-6 sm:w-auto md:h-10">
              <HugeiconsIcon icon={MessageCircleIcon} strokeWidth={2} data-icon="inline-start" />
              {labels.sendButton}
            </Button>
          </div>
        </div>

        {/* Polite announcement for the copy confirmation; the visible feedback is the button label. */}
        <p role="status" className="sr-only">
          {copied ? labels.copiedButton : ''}
        </p>
        {notice ? (
          <p role="alert" className="text-sm text-destructive lg:text-right">
            {notice.text}
          </p>
        ) : null}
        {fallbackText ? (
          <Textarea
            readOnly
            aria-label={labels.copyButton}
            value={fallbackText}
            rows={7}
            onFocus={(e) => e.currentTarget.select()}
            className="bg-background"
          />
        ) : null}
      </div>
    </form>
  )
}

function SelectField({
  id,
  value,
  onChange,
  options,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <Select items={options} value={value} onValueChange={(next) => next != null && onChange(String(next))}>
      <SelectTrigger
        id={id}
        className="w-full min-w-0 bg-background px-4 text-base hover:bg-blush/30 data-popup-open:border-ring data-[size=default]:h-11 md:text-sm md:data-[size=default]:h-10"
      >
        <SelectValue className="block! min-w-0 truncate" />
      </SelectTrigger>
      {/* Themed list: hairline border instead of a drop shadow; grows to fit long labels, wraps if the screen is narrow. */}
      <SelectContent className="w-auto max-w-(--available-width) min-w-(--anchor-width) border border-border p-1 shadow-none ring-0">
        {options.map((o) => (
          <SelectItem
            key={o.value}
            value={o.value}
            className="py-2.5 pr-9 pl-3 focus:bg-blush/60 data-selected:font-medium [&>span:first-child]:whitespace-normal"
          >
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
