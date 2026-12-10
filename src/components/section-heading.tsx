import { RevealText } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'
import type { SectionHeading as SectionHeadingData } from '@/payload-types'

type Props = {
  heading: Pick<SectionHeadingData, 'before' | 'emphasis' | 'after'>
  /** Heading level; the page has one h1 (hero), sections use h2. */
  as?: 'h1' | 'h2'
  className?: string
  emphasisClassName?: string
  afterClassName?: string
  /** Word-by-word entrance. `on: 'mount'` for above-the-fold headings, otherwise once when scrolled into view. */
  reveal?: { delay?: number; on?: 'view' | 'mount' }
}

const WORD_GAP = 0.04

/**
 * Whole title is set in the serif (Instrument Serif, 400 only). Upright for now; to try italic, add `italic` here.
 * Applied after the caller's className so it wins over their sans weight/tracking.
 */
const TITLE_FONT = 'font-serif font-normal tracking-normal'

const wordCount = (text?: string | null) => (text ? text.split(/\s+/).filter(Boolean).length : 0)

/**
 * Renders `before <em>emphasis</em> after`, all in the serif face (see TITLE_FONT).
 * Fixture strings carry no outer spaces; this component supplies them.
 * With `reveal`, the words rise in sequence across the three segments (a single continuous stagger).
 */
export function SectionHeading({
  heading,
  as: Tag = 'h2',
  className,
  emphasisClassName,
  afterClassName,
  reveal,
}: Props) {
  const { before, emphasis, after } = heading
  const text = (value: string, offset: number) =>
    reveal ? (
      <RevealText text={value} on={reveal.on} delay={(reveal.delay ?? 0) + offset * WORD_GAP} stagger={WORD_GAP} />
    ) : (
      value
    )

  return (
    <Tag className={cn(className, TITLE_FONT)}>
      {text(before, 0)}{' '}
      <em className={cn('not-italic', emphasisClassName)}>
        {text(emphasis, wordCount(before))}
      </em>
      {after ? (
        <>
          {' '}
          <span className={afterClassName}>{text(after, wordCount(before) + wordCount(emphasis))}</span>
        </>
      ) : null}
    </Tag>
  )
}
