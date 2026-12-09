'use client'

import { useRef, type ReactNode } from 'react'
import { m, useScroll, useSpring, useTransform } from 'motion/react'

type ParallaxProps = {
  children: ReactNode
  /** Classes for the moving wrapper (positioning, z-index, blend mode all belong here, not on the child). */
  className?: string
  /** Vertical travel in px, +/- around the centre of the section's pass through the viewport. */
  y?: number
  /** Rotation swing in degrees over the same pass. */
  rotate?: number
  /** Scale at the start and end of the pass; 1 at the middle. */
  scale?: number
}

/**
 * Scroll-linked drift for decorative art: translate, a few degrees of rotation and a little scale while its
 * box travels through the viewport. A soft spring smooths wheel/touch jitter. The wrapper owns the transform,
 * so blend modes / stacking from `className` apply to it, not to a child inside a new stacking context.
 */
export function Parallax({ children, className, y = 40, rotate = 4, scale = 1.04 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 })
  const ty = useTransform(smooth, [0, 1], [y, -y])
  const rot = useTransform(smooth, [0, 1], [-rotate, rotate])
  const sc = useTransform(smooth, [0, 0.5, 1], [scale, 1, scale])

  return (
    <m.div
      data-m=""
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ y: ty, rotate: rot, scale: sc }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.6, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}
