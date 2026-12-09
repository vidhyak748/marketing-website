import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  BabyIcon,
  BrainIcon,
  Chat01Icon,
  FavouriteIcon,
  SparklesIcon,
  Target01Icon,
  UserMultiple02Icon,
} from '@hugeicons/core-free-icons'

import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { Media, ServicesBlock, Tone } from '@/payload-types'

type Props = Omit<ServicesBlock, 'blockType' | 'id' | 'blockName'>
type ServiceIcon = ServicesBlock['items'][number]['icon']

/** `icon` select value -> hugeicons export. */
const serviceIcons: Record<ServiceIcon, typeof BrainIcon> = {
  counselling: Chat01Icon,
  support: FavouriteIcon,
  cbt: BrainIcon,
  child: BabyIcon,
  parent: UserMultiple02Icon,
  behaviour: Target01Icon,
}

/** Tone -> translucent icon-chip fill. Full literal class names so Tailwind can see them. */
const chipClasses: Record<Tone, string> = {
  blush: 'bg-blush/70',
  sand: 'bg-sand/70',
  coral: 'bg-coral/70',
  apricot: 'bg-apricot/70',
}

/** `upload` fields are an id until populated; only render when the doc is present. */
function resolveImage(image: ServicesBlock['backgroundImage']): Media | null {
  return image && typeof image === 'object' && image.url ? image : null
}

export function Services({ anchor, heading, backgroundImage, items }: Props) {
  const art = resolveImage(backgroundImage)

  return (
    <section
      id={anchor || 'services'}
      className="relative isolate overflow-hidden bg-cream pt-16 pb-10 md:pt-20 md:pb-12 lg:pt-24 lg:pb-14"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-3 md:mb-12 lg:mb-14">
          {heading.eyebrow ? <p className="font-serif text-xl text-terracotta italic">{heading.eyebrow}</p> : null}
          <SectionHeading
            as="h2"
            heading={heading}
            emphasisClassName="whitespace-nowrap"
            className="text-[clamp(2.25rem,1rem+3vw,4rem)] leading-[1.05] font-medium tracking-tight text-balance"
          />
        </div>

        {/* The art is positioned against this wrapper, so it stays centred on the cards at every width. */}
        <div className="relative">
          {art?.url ? (
            <Image
              src={art.url}
              alt=""
              aria-hidden="true"
              width={art.width ?? 1344}
              height={art.height ?? 768}
              sizes="(min-width: 1024px) 90vw, (min-width: 768px) 130vw, 220vw"
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[80%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 mix-blend-multiply select-none [mask-image:radial-gradient(ellipse_closest-side,black_82%,transparent)] md:h-auto md:w-[130%] lg:w-[110%] dark:hidden"
            />
          ) : null}

          <ul role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => {
              const featured = Boolean(item.featured)
              return (
                <li key={item.id ?? i} className="flex">
                  <Card
                    className={cn(
                      // Glass: translucent fill + blur/saturate of whatever is behind + light hairline edge.
                      'w-full justify-start gap-4 rounded-3xl border border-border/50 bg-background/65 px-6 md:bg-background/45 shadow-lg shadow-foreground/5 ring-1 ring-background/60 backdrop-blur-xl backdrop-saturate-150 [--card-spacing:--spacing(6)] md:px-7 md:[--card-spacing:--spacing(7)]',
                      'transition-[background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:hover:translate-y-0',
                      featured
                        ? 'border-terracotta/15 bg-linear-to-br from-coral/40 to-blush/30 ring-terracotta/25 hover:shadow-xl'
                        : 'hover:bg-background/60',
                    )}
                  >
                    {/* Top row: icon chip left, optional featured label right (uses space the chip row already occupies). */}
                    <div className="flex min-h-11 items-start justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'grid size-11 shrink-0 place-items-center rounded-full text-foreground',
                          chipClasses[item.tone],
                        )}
                      >
                        <HugeiconsIcon icon={serviceIcons[item.icon]} size={22} strokeWidth={1.5} />
                      </span>
                      {featured && item.featuredLabel ? (
                        <p className="flex items-center gap-1.5 self-center text-xs font-medium tracking-wide text-terracotta uppercase">
                          <HugeiconsIcon icon={SparklesIcon} size={14} strokeWidth={1.75} aria-hidden="true" />
                          {item.featuredLabel}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="text-lg leading-snug font-medium text-balance">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">{item.description}</p>
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>
        </div>
      </Container>
    </section>
  )
}
