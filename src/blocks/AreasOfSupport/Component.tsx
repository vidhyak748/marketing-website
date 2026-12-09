import { HugeiconsIcon } from '@hugeicons/react'
import {
  BabyIcon,
  BookOpen01Icon,
  BrainIcon,
  Fire02Icon,
  Plant01Icon,
  PuzzleIcon,
  StarIcon,
  SunCloud01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons'

import { CMSLink } from '@/components/cms-link'
import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { toneClasses } from '@/lib/tones'
import { cn } from '@/lib/utils'
import type { AreasOfSupportBlock, Tone } from '@/payload-types'

type Props = Omit<AreasOfSupportBlock, 'blockType' | 'id' | 'blockName'>
type AreaIcon = AreasOfSupportBlock['items'][number]['icon']

/** `icon` select value -> hugeicons export. */
const areaIcons: Record<AreaIcon, typeof BrainIcon> = {
  anxiety: BrainIcon,
  mood: SunCloud01Icon,
  relationship: UserGroupIcon,
  confidence: StarIcon,
  anger: Fire02Icon,
  behaviour: PuzzleIcon,
  child: BabyIcon,
  learning: BookOpen01Icon,
  growth: Plant01Icon,
}

/** Tone -> soft hover wash for the whole cell. Full literal class names so Tailwind can see them. */
const toneHoverClasses: Record<Tone, string> = {
  blush: 'hover:bg-blush/40',
  sand: 'hover:bg-sand/40',
  coral: 'hover:bg-coral/40',
  apricot: 'hover:bg-apricot/40',
}

const cellPadding = 'p-6 md:p-8'

export function AreasOfSupport({ anchor, heading, items, cta }: Props) {
  const hasCta = Boolean(cta?.link?.label)

  return (
    <section id={anchor || 'support'} className="bg-background py-16 md:py-20 lg:py-24">
      <Container>
        {/*
          One ruled surface: the grid background is the border colour and every cell paints
          bg-background over it, so the 1px gaps read as crisp hairlines with no doubled borders.
          A plain div rather than Card: Card adds its own padding, gap and ring that would have to be undone.
        */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {/* Intro cell: wider, not a list item */}
          <div className="flex flex-col justify-center gap-4 bg-background p-6 md:col-span-2 md:p-8 lg:p-10">
            {heading.eyebrow ? <p className="font-serif text-xl text-terracotta italic">{heading.eyebrow}</p> : null}
            <SectionHeading
              as="h2"
              heading={heading}
              emphasisClassName="whitespace-nowrap"
              className="text-[clamp(2.25rem,1rem+3vw,4rem)] leading-[1.05] font-medium tracking-tight text-balance"
            />
            {heading.description ? (
              <p className="max-w-[46ch] text-base text-pretty text-muted-foreground lg:text-lg">
                {heading.description}
              </p>
            ) : null}
          </div>

          {/*
            The list wraps only the items. `contents` removes its box so each <li> is a direct grid cell,
            and `role="list"` restores list semantics that some browsers drop for display: contents.
            Intro and CTA stay outside the list because they are not areas of support.
          */}
          <ol role="list" className="contents">
            {items.map((item, i) => (
              <li
                key={item.id ?? i}
                className={cn(
                  'group/cell flex items-center gap-4 bg-background px-5 py-4 transition-colors duration-300 ease-out md:min-h-40 md:flex-col md:items-stretch md:justify-between md:gap-6 md:p-8 lg:min-h-44',
                  toneHoverClasses[item.tone],
                )}
              >
                <div className="contents md:flex md:items-start md:justify-between md:gap-4">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'grid size-10 shrink-0 place-items-center rounded-full md:size-11 text-foreground transition-transform duration-300 ease-out group-hover/cell:scale-105',
                      toneClasses[item.tone],
                    )}
                  >
                    <HugeiconsIcon icon={areaIcons[item.icon]} size={22} strokeWidth={1.5} />
                  </span>
                  <span className="order-last ml-auto text-sm text-muted-foreground tabular-nums md:order-none md:ml-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-base leading-snug font-medium text-pretty md:text-lg md:text-balance">{item.title}</h3>
              </li>
            ))}
          </ol>

          {hasCta && cta?.link ? (
            <div className={cn('flex flex-col justify-between gap-4 bg-primary text-primary-foreground md:min-h-40 md:gap-6 lg:min-h-44', cellPadding)}>
              {cta.text ? <p className="text-lg leading-snug font-medium text-balance">{cta.text}</p> : null}
              <CMSLink link={cta.link} variant="secondary" size="lg" className="self-start" />
            </div>
          ) : (
            // Keeps the ruled grid a clean rectangle when no CTA is set (empty slot would otherwise show the border colour).
            <div aria-hidden="true" className="hidden bg-background md:block" />
          )}
        </div>
      </Container>
    </section>
  )
}
