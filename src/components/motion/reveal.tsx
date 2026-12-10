'use client'

import * as React from 'react'
import { m, stagger, type Variants } from 'motion/react'

import { Card } from '@/components/ui/card'

import { reveal } from './tokens'

/** Tags the reveal wrappers can render as. A fixed set (not `m.create` at render time) keeps components stable. */
const tags = {
  div: m.div,
  span: m.span,
  p: m.p,
  li: m.li,
  ul: m.ul,
  ol: m.ol,
  section: m.section,
  header: m.header,
  form: m.form,
  article: m.article,
} as const
type Tag = keyof typeof tags

/** `m[as]` has a different prop type per tag; the wrappers only pass standard HTML props, so one loose type is honest. */
type AnyMotion = React.ComponentType<Record<string, unknown>>
const motionTags = tags as unknown as Record<Tag, AnyMotion>

type Shape = {
  /** Seconds before this item's own animation starts (on top of any group stagger). */
  delay?: number
  /** Rise distance in px (negative drops in from above). */
  y?: number
  /** Start scale (1 = none). */
  scale?: number
  duration?: number
}

function itemVariants({ y = reveal.y, scale = 1, duration = reveal.duration, delay }: Shape): Variants {
  return {
    hidden: { opacity: 0, y, scale },
    // `delay` only when given: an item's own transition delay (even 0) replaces the delay its RevealGroup hands
    // down, which silently disabled every group's startDelay and stagger.
    show: { opacity: 1, y: 0, scale: 1, transition: { duration, ease: reveal.ease, ...(delay !== undefined && { delay }) } },
  }
}

type HTMLProps = Omit<React.HTMLAttributes<HTMLElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'>

type RevealProps = HTMLProps &
  Shape & {
    as?: Tag
    /** `view`: when scrolled into view (once). `mount`: immediately on first render (above-the-fold, header). */
    on?: 'view' | 'mount'
    /** Override the viewport trigger, e.g. `margin: '0px'` for elements pinned to the very end of the page. */
    margin?: string
    amount?: number
  }

/** Fades and rises its children once. Children stay server-rendered; only this wrapper is a client component. */
export function Reveal({
  as = 'div',
  delay = 0,
  y,
  scale,
  duration,
  on = 'view',
  margin,
  amount,
  children,
  ...rest
}: RevealProps) {
  const Comp = motionTags[as]
  const variants = React.useMemo(() => itemVariants({ y, scale, duration, delay }), [y, scale, duration, delay])
  const trigger =
    on === 'mount'
      ? { animate: 'show' }
      : { whileInView: 'show', viewport: { ...reveal.viewport, ...(margin && { margin }), ...(amount && { amount }) } }
  return (
    <Comp
      data-m=""
      variants={variants}
      initial="hidden"
      {...trigger}
      {...rest}
    >
      {children}
    </Comp>
  )
}

type GroupProps = HTMLProps & {
  as?: Tag
  /** Seconds between siblings. */
  stagger?: number
  /** Seconds before the first child starts. */
  delay?: number
  on?: 'view' | 'mount'
  margin?: string
  amount?: number
  /** Passed straight to the element (e.g. `noValidate`, `onSubmit` when `as="form"`). */
  [prop: `data-${string}`]: string | undefined
}

/** Triggers once in view and staggers every descendant `RevealItem` / `RevealCard`. The group itself stays visible. */
export function RevealGroup({
  as = 'div',
  stagger: gap = reveal.stagger,
  delay = 0,
  on = 'view',
  margin,
  amount,
  children,
  ...rest
}: GroupProps) {
  const Comp = motionTags[as]
  const variants = React.useMemo<Variants>(
    () => ({ hidden: {}, show: { transition: { delayChildren: stagger(gap, { startDelay: delay }) } } }),
    [gap, delay],
  )
  const trigger =
    on === 'mount'
      ? { animate: 'show' }
      : { whileInView: 'show', viewport: { ...reveal.viewport, ...(margin && { margin }), ...(amount && { amount }) } }
  return (
    <Comp data-m="" variants={variants} initial="hidden" {...trigger} {...rest}>
      {children}
    </Comp>
  )
}

type ItemProps = HTMLProps & Shape & { as?: Tag }

/** A child of `RevealGroup`: inherits the group's trigger and stagger. */
export function RevealItem({ as = 'div', y, scale, duration, delay, children, ...rest }: ItemProps) {
  const Comp = motionTags[as]
  const variants = React.useMemo(() => itemVariants({ y, scale, duration, delay }), [y, scale, duration, delay])
  return (
    <Comp data-m="" variants={variants} {...rest}>
      {children}
    </Comp>
  )
}

const MotionCard = m.create(Card)

type CardProps = React.ComponentProps<typeof Card> &
  Shape & {
    /** Inside a `RevealGroup` (inherits trigger + stagger) or standalone (own in-view trigger). */
    grouped?: boolean
  }

/**
 * `Card` that reveals by itself. Used where the card owns a `backdrop-filter`: an ancestor at opacity < 1
 * would cut the blur off until the fade ends, so the fading element has to be the card itself.
 */
export function RevealCard({ grouped = false, delay, y, scale, duration, ...rest }: CardProps) {
  const variants = React.useMemo(() => itemVariants({ y, scale, duration, delay }), [y, scale, duration, delay])
  const trigger = grouped ? {} : { initial: 'hidden', whileInView: 'show', viewport: reveal.viewport }
  const Comp = MotionCard as unknown as AnyMotion
  return <Comp data-m="" variants={variants} {...trigger} {...rest} />
}

type TextProps = {
  text: string
  /** Seconds before the first word. */
  delay?: number
  /** Seconds between words. */
  stagger?: number
  className?: string
  on?: 'view' | 'mount'
  margin?: string
}

/**
 * Splits `text` into words that rise and fade in one after another. Words are real inline-block text
 * separated by normal spaces, so wrapping, `text-balance` and screen readers behave as for plain text.
 * No overflow clipping: tight line-heights and italic serif overhangs would get cut.
 */
export function RevealText({ text, delay = 0, stagger: gap = 0.04, className, on = 'view', margin }: TextProps) {
  const words = text.split(/\s+/).filter(Boolean)
  const parent = React.useMemo<Variants>(
    () => ({ hidden: {}, show: { transition: { delayChildren: stagger(gap, { startDelay: delay }) } } }),
    [gap, delay],
  )
  const child = React.useMemo<Variants>(
    () => ({
      hidden: { opacity: 0, y: '0.45em' },
      show: { opacity: 1, y: '0em', transition: { duration: 0.9, ease: reveal.ease } },
    }),
    [],
  )
  const trigger =
    on === 'mount'
      ? { animate: 'show' }
      : { whileInView: 'show', viewport: { ...reveal.viewport, ...(margin && { margin }) } }
  const Parent = m.span as unknown as AnyMotion
  const Word = m.span as unknown as AnyMotion
  return (
    <Parent data-m="" className={className} variants={parent} initial="hidden" {...trigger}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          {i > 0 ? ' ' : null}
          <Word data-m="" className="inline-block" variants={child}>
            {word}
          </Word>
        </React.Fragment>
      ))}
    </Parent>
  )
}

type DrawProps = {
  /** Axis the line grows along. */
  axis?: 'x' | 'y'
  delay?: number
  duration?: number
  className?: string
  margin?: string
}

/** A decorative rule that draws itself in (scale from its origin). Size, colour and origin come from `className`. */
export function Draw({ axis = 'x', delay = 0, duration = 1, className, margin }: DrawProps) {
  const from = axis === 'x' ? { scaleX: 0 } : { scaleY: 0 }
  const to = axis === 'x' ? { scaleX: 1 } : { scaleY: 1 }
  return (
    <m.span
      data-m=""
      aria-hidden="true"
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ ...reveal.viewport, ...(margin && { margin }) }}
      transition={{ duration, delay, ease: reveal.ease }}
    />
  )
}
