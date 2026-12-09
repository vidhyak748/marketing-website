'use client'

import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import type { ReactNode } from 'react'

import { reveal } from './tokens'

/**
 * App-wide motion setup. `LazyMotion` + the lightweight `m` components keep the animation bundle small
 * (`strict` makes a stray full `motion.*` component throw instead of silently bloating it); `domAnimation`
 * covers variants, `whileInView`, hover/tap and keyframes. Nothing here needs layout or drag, so no `domMax`.
 *
 * `reducedMotion="user"` makes motion skip transform animations when the visitor asks for less motion.
 * Opacity would still fade, so globals.css also pins every `[data-m]` element visible and untransformed
 * under `prefers-reduced-motion: reduce` (content just appears).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: reveal.duration, ease: reveal.ease }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}
