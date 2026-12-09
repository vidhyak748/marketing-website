'use client'

import type { ReactNode } from 'react'
import { m } from 'motion/react'

import { reveal } from './tokens'

type FloatProps = {
  children: ReactNode
  /** Positioning / sizing classes for the outer wrapper (so `absolute` placement keeps working). */
  className?: string
  /** One full drift cycle (there and back is 2x), seconds. Give each instance a different value. */
  duration?: number
  /** Seconds before the entrance begins; the drift starts when the entrance ends. */
  delay?: number
  /** Vertical drift in px. */
  distance?: number
  /** Rotation swing in degrees. */
  tilt?: number
}

/**
 * Decorative art: fades/scales in with a slight turn on mount, then drifts for as long as the page is open.
 * Two nested elements so the one-off entrance and the endless loop never compete for the same transform.
 * Outer = entrance, inner = loop. Under reduced motion globals.css pins both still and visible.
 */
export function Float({ children, className, duration = 7, delay = 0, distance = 10, tilt = 3 }: FloatProps) {
  const intro = 1.1
  return (
    <m.span
      data-m=""
      aria-hidden="true"
      className={className}
      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: intro, delay, ease: reveal.ease }}
    >
      <m.span
        data-m=""
        className="block size-full"
        initial={{ y: 0, rotate: -tilt }}
        animate={{ y: -distance, rotate: tilt }}
        transition={{
          duration,
          delay: delay + intro * 0.6,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatType: 'mirror',
        }}
      >
        {children}
      </m.span>
    </m.span>
  )
}

type BreatheProps = {
  children: ReactNode
  className?: string
  /** Half a breath (in or out), seconds. */
  duration?: number
  scale?: number
}

/** Reveals once (rise + settle) then "breathes": a very slow scale pulse, only while it is on screen. */
export function Breathe({ children, className, duration = 6, scale = 1.03 }: BreatheProps) {
  return (
    <m.div
      data-m=""
      className={className}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: reveal.ease }}
    >
      <m.div
        data-m=""
        initial={{ scale: 1 }}
        whileInView={{
          scale,
          transition: { duration, delay: 1, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' },
        }}
        viewport={{ amount: 0.2 }}
      >
        {children}
      </m.div>
    </m.div>
  )
}
