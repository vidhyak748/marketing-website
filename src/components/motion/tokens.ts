/** Shared motion language: calm ease-out, 16-24px travel, once only. */
export const reveal = {
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  duration: 0.8,
  /** Travel in px for a standard rise. */
  y: 20,
  /** Gap between staggered siblings, seconds. */
  stagger: 0.08,
  /** Reveal once the element is ~20% visible and clear of the bottom edge by 10%. */
  viewport: { once: true, amount: 0.2, margin: '0px 0px -10% 0px' },
}
