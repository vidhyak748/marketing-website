import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { QuoteTileBlock } from '@/payload-types'

import { toneClasses } from '@/lib/tones'

type Props = Omit<QuoteTileBlock, 'blockType' | 'id' | 'blockName'> & { className?: string }

export function QuoteTile({ text, tone, className }: Props) {
  return (
    <Card className={cn('justify-end text-foreground md:flex-auto', toneClasses[tone], className)}>
      <CardContent>
        <blockquote className="font-serif text-2xl leading-snug font-normal text-balance italic sm:text-3xl">
          {text}
        </blockquote>
      </CardContent>
    </Card>
  )
}
