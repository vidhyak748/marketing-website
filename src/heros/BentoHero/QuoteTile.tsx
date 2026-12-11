import { cn } from '@/lib/utils'
import type { QuoteTileBlock } from '@/payload-types'

type Props = Omit<QuoteTileBlock, 'blockType' | 'id' | 'blockName'> & { className?: string }

/** A short closing line under the approach statement. `tone` is unused: the quote has no surface. */
export function QuoteTile({ text, className }: Props) {
  return <p className={cn('text-sm tracking-wide text-muted-foreground md:text-base', className)}>{text}</p>
}
