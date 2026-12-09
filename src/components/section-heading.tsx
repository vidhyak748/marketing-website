import { cn } from '@/lib/utils'
import type { SectionHeading as SectionHeadingData } from '@/payload-types'

type Props = {
  heading: Pick<SectionHeadingData, 'before' | 'emphasis' | 'after'>
  /** Heading level; the page has one h1 (hero), sections use h2. */
  as?: 'h1' | 'h2'
  className?: string
  emphasisClassName?: string
  afterClassName?: string
}

/**
 * Renders `before <em>emphasis</em> after` with the serif-italic emphasis.
 * Fixture strings carry no outer spaces; this component supplies them.
 */
export function SectionHeading({
  heading,
  as: Tag = 'h2',
  className,
  emphasisClassName,
  afterClassName,
}: Props) {
  return (
    <Tag className={className}>
      {heading.before}{' '}
      <em className={cn('font-serif font-normal italic', emphasisClassName)}>{heading.emphasis}</em>
      {heading.after ? (
        <>
          {' '}
          <span className={afterClassName}>{heading.after}</span>
        </>
      ) : null}
    </Tag>
  )
}
