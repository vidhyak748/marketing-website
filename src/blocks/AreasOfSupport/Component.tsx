import { HugeiconsIcon } from '@hugeicons/react'
import {
  BrainIcon,
  Plant01Icon,
  PuzzleIcon,
  Route01Icon,
  StarIcon,
  SunCloud01Icon,
  UserGroupIcon,
  UserIcon,
} from '@hugeicons/core-free-icons'

import { CMSLink } from '@/components/cms-link'
import { Container } from '@/components/container'
import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { toneClasses, type Tone } from '@/lib/tones'
import { cn } from '@/lib/utils'
import type { AreasOfSupportBlock } from '@/payload-types'

type Props = Omit<AreasOfSupportBlock, 'blockType' | 'id' | 'blockName'>
type AreaIcon = AreasOfSupportBlock['items'][number]['icon']

/** `icon` select value -> hugeicons export. */
const areaIcons: Record<AreaIcon, typeof BrainIcon> = {
  anxiety: BrainIcon,
  mood: SunCloud01Icon,
  relationship: UserGroupIcon,
  confidence: StarIcon,
  behaviour: PuzzleIcon,
  adolescent: UserIcon,
  transition: Route01Icon,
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
          Motion: the cells keep their opaque background (a fading cell would show the border colour through it);
          only each cell's content fades and rises, staggered from the grid.
        */}
        <RevealGroup
          stagger={0.05}
          amount={0.1}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Intro cell: wider, not a list item */}
          <div className="flex flex-col justify-center gap-4 bg-background p-6 md:col-span-2 md:p-8 lg:p-10">
            {heading.eyebrow ? (
              <RevealItem as="p" y={12} className="font-serif text-xl text-terracotta italic">
                {heading.eyebrow}
              </RevealItem>
            ) : null}
            <SectionHeading
              as="h2"
              heading={heading}
              emphasisClassName="whitespace-nowrap"
              className="text-[clamp(2.25rem,1rem+3vw,4rem)] leading-[1.05] font-medium tracking-tight text-balance"
              reveal={{ delay: 0.05 }}
            />
            {heading.description ? (
              <RevealItem as="p" className="max-w-[46ch] text-base text-pretty text-muted-foreground lg:text-lg">
                {heading.description}
              </RevealItem>
            ) : null}
          </div>

          {/*
            The list wraps only the items. `contents` removes its box so each <li> is a direct grid cell,
            and `role="list"` restores list semantics that some browsers drop for display: contents.
            Intro and CTA stay outside the list because they are not areas of support.
          */}
          <ul role="list" className="contents">
            {items.map((item, i) => (
              <li
                key={item.id ?? i}
                className={cn(
                  'group/cell flex bg-background transition-colors duration-300 ease-out md:min-h-40 lg:min-h-44',
                  toneHoverClasses[item.tone],
                )}
              >
                <RevealItem
                  y={14}
                  className="flex w-full items-center gap-4 px-5 py-4 md:flex-col md:items-stretch md:justify-between md:gap-6 md:p-8"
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
                  </div>
                  <h3 className="text-base leading-snug font-medium text-pretty md:text-lg md:text-balance">{item.title}</h3>
                </RevealItem>
              </li>
            ))}
          </ul>

          {hasCta && cta?.link ? (
            <div className={cn('flex flex-col justify-between gap-4 bg-primary text-primary-foreground md:col-span-2 md:min-h-40 md:gap-6 lg:min-h-44', cellPadding)}>
              {cta.text ? (
                <RevealItem as="p" className="text-lg leading-snug font-medium text-balance">
                  {cta.text}
                </RevealItem>
              ) : null}
              <RevealItem className="self-start">
                <CMSLink link={cta.link} variant="secondary" size="lg" />
              </RevealItem>
            </div>
          ) : (
            // Keeps the ruled grid a clean rectangle when no CTA is set (empty slot would otherwise show the border colour).
            <div aria-hidden="true" className="hidden bg-background md:col-span-2 md:block" />
          )}
        </RevealGroup>
      </Container>
    </section>
  )
}
