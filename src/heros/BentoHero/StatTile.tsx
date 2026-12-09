import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { StatTileBlock } from '@/payload-types'

import { toneClasses } from '@/lib/tones'

type Props = Omit<StatTileBlock, 'blockType' | 'id' | 'blockName'> & { className?: string }

export function StatTile({ value, label, tone, className }: Props) {
  return (
    <Card className={cn('flex-auto justify-between gap-3 text-foreground', toneClasses[tone], className)}>
      <CardHeader>
        <CardTitle
          className={cn(
            'leading-none font-medium tracking-tight text-balance',
            value.length > 8 ? 'text-4xl leading-[1.05] sm:text-[2.75rem]' : 'text-5xl sm:text-6xl',
          )}
        >
          {value}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-sm text-foreground">{label}</CardDescription>
      </CardContent>
    </Card>
  )
}
