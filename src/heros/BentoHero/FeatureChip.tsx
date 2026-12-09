import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, FlowerIcon, HeartIcon, TranslateIcon } from '@hugeicons/core-free-icons'

import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { FeatureChipBlock } from '@/payload-types'

type Props = Omit<FeatureChipBlock, 'blockType' | 'id' | 'blockName'> & { className?: string }

const icons = { flower: FlowerIcon, heart: HeartIcon, language: TranslateIcon, calendar: Calendar03Icon }

export function FeatureChip({ icon, title, text, className }: Props) {
  return (
    <Card size="sm" className={cn('justify-center bg-cream md:flex-auto', className)}>
      <CardContent className="flex items-center gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-petal/25 text-terracotta">
          <HugeiconsIcon icon={icons[icon]} size={22} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
          <CardDescription>{text}</CardDescription>
        </div>
      </CardContent>
    </Card>
  )
}
