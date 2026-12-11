import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { ApproachTileBlock } from '@/payload-types'

type Props = Omit<ApproachTileBlock, 'blockType' | 'id' | 'blockName'> & { className?: string }

/** The approach statement: optional tag pills, a serif eyebrow and one line. Plain text, no surface. */
export function ApproachTile({ tags, eyebrow, title, className }: Props) {
  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      {tags?.length ? (
        <div className="mb-1 flex flex-wrap justify-center gap-2">
          {tags.map((item, i) => (
            <Badge key={item.id ?? i} variant="outline">
              {item.tag}
            </Badge>
          ))}
        </div>
      ) : null}
      <p className="font-serif text-lg text-terracotta italic">{eyebrow}</p>
      <p className="font-serif text-2xl leading-snug text-balance md:text-[1.75rem]">{title}</p>
    </div>
  )
}
