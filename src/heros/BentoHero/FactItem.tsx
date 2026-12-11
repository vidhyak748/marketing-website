import type { ReactNode } from 'react'

import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

import { cn } from '@/lib/utils'

/** Soft tint behind each pebble; cycles by position so neighbours differ. */
const pebbleTones = ['bg-blush', 'bg-sand', 'bg-coral', 'bg-apricot']

/** Organic, irregular outlines; one per position (full literal classes so Tailwind sees them). */
const pebbleShapes = [
  'rounded-[62%_38%_55%_45%/45%_60%_40%_55%]',
  'rounded-[40%_60%_38%_62%/58%_42%_60%_40%]',
  'rounded-[55%_45%_68%_32%/40%_55%_45%_60%]',
  'rounded-[35%_65%_50%_50%/60%_40%_62%_38%]',
  'rounded-[65%_35%_40%_60%/42%_58%_45%_55%]',
]

type Props = {
  /** Position in the facts row; picks the chip tint and the icon's pebble outline. */
  index: number
  /** Omit for a chip without an icon (stat tiles have none). */
  icon?: IconSvgElement
  title: ReactNode
  /** Optional short line; shown after the title in a muted tone. */
  text?: ReactNode
  className?: string
}

/** One fact as a soft tinted chip: the icon sits in an organic pebble, the title beside it on one line. */
export function FactItem({ index, icon, title, text, className }: Props) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 md:gap-2.5 md:py-2 md:pr-5 md:pl-2',
        pebbleTones[index % pebbleTones.length],
        className,
      )}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className={cn(
            'grid h-8 w-9 shrink-0 place-items-center bg-background/80 text-terracotta',
            pebbleShapes[index % pebbleShapes.length],
          )}
        >
          <HugeiconsIcon icon={icon} size={17} strokeWidth={1.6} />
        </span>
      ) : null}
      <span className="text-sm font-medium whitespace-nowrap md:text-[0.95rem]">
        {title}
        {text ? <span className="font-normal text-muted-foreground"> {text}</span> : null}
      </span>
    </div>
  )
}
