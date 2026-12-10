import Image from 'next/image'

import { CMSLink } from '@/components/cms-link'
import { Container } from '@/components/container'
import { Float } from '@/components/motion/float'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import type { HeroOrnamentPlacement, HeroTile, Page } from '@/payload-types'
import { cn } from '@/lib/utils'

import { ApproachTile } from './ApproachTile'
import { FeatureChip } from './FeatureChip'
import { QuoteTile } from './QuoteTile'
import { StatTile } from './StatTile'

/** Decorative symbols sit in the empty space either side of the centred heading (md+ only). */
const ornamentClasses: Record<HeroOrnamentPlacement, string> = {
  // Phones: small symbols in the side gaps of the centred heading lines and above the badge.
  // md+: the free space beside the badge row (left, top right) and the button row (bottom right).
  left: 'top-[5.75rem] -left-5 size-10 -rotate-12 min-[400px]:size-11 md:top-0 md:left-[3%] md:size-14 lg:left-[6%] lg:size-16 xl:-top-2 xl:size-20 2xl:left-[10%] 2xl:size-24',
  topRight:
    'top-[12.25rem] -right-4 size-10 rotate-6 md:top-6 md:right-[3%] md:size-12 lg:right-[6%] lg:size-14 xl:top-1 xl:size-16 2xl:right-[10%] 2xl:size-20',
  bottomRight:
    '-top-10 right-0 size-8 rotate-12 md:top-auto md:right-[8%] md:bottom-0 md:size-10 lg:right-[14%] lg:size-12 xl:size-14 2xl:right-[18%] 2xl:size-16',
}

function pick<T extends HeroTile['blockType']>(tiles: HeroTile[], type: T) {
  return tiles.filter((tile): tile is Extract<HeroTile, { blockType: T }> => tile.blockType === type)
}

export function BentoHero({ badge, heading, links, ornaments, tiles }: Page['hero']) {
  const all = tiles ?? []
  const approach = pick(all, 'approachTile')
  const stats = pick(all, 'statTile')
  const chips = pick(all, 'featureChip')
  const quotes = pick(all, 'quoteTile')

  return (
    <section className="isolate py-10 md:py-14 lg:py-16">
      <Container className="flex flex-col items-center gap-10 md:gap-12">
        <div className="relative flex w-full flex-col items-center gap-6 text-center">
          {ornaments?.map(({ image, placement, id }, i) =>
            image?.url ? (
              // Positioning lives on the Float wrapper; each symbol drifts at its own tempo so they never move in step.
              <Float
                key={id ?? i}
                className={cn('pointer-events-none absolute -z-10 select-none', ornamentClasses[placement])}
                duration={[7.5, 9, 6.5][i % 3]}
                delay={0.25 + i * 0.25}
                distance={[10, 8, 12][i % 3]}
                tilt={[3, 2.5, 4][i % 3]}
              >
                <Image
                  src={image.url}
                  alt=""
                  aria-hidden="true"
                  width={image.width ?? 400}
                  height={image.height ?? 400}
                  sizes="(min-width: 1536px) 96px, (min-width: 768px) 80px, 48px"
                  className="size-full object-contain"
                />
              </Float>
            ) : null,
          )}

          {badge ? (
            <Reveal on="mount" y={12} className="max-w-full">
              <Badge
                variant="outline"
                className="h-auto max-w-full border-blush bg-cream px-4 py-1.5 text-sm font-medium whitespace-normal text-terracotta"
              >
                {badge}
              </Badge>
            </Reveal>
          ) : null}

          {heading ? (
            <SectionHeading
              as="h1"
              heading={heading}
              className="max-w-[16em] text-[2.2rem] sm:text-[clamp(2.25rem,1.25rem+4.5vw,4.5rem)] leading-[1.08] font-medium tracking-tight text-balance"
              reveal={{ on: 'mount', delay: 0.12 }}
            />
          ) : null}

          {heading?.description ? (
            <Reveal as="p" on="mount" delay={0.5} className="max-w-[60ch] text-base text-pretty text-muted-foreground md:text-lg">
              {heading.description}
            </Reveal>
          ) : null}

          {links?.length ? (
            <Reveal on="mount" delay={0.62} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              {links.map(({ link, id }, i) => (
                <CMSLink key={id ?? i} link={link} size="lg" className="h-11 px-6" />
              ))}
            </Reveal>
          ) : null}
        </div>

        {all.length ? (
          // Tiles rise one after another; each wrapper is a grid so its card still stretches to the row/column height.
          // On mount, not in view: on phones the stacked tiles are far taller than the screen, so the view threshold
          // was never met at load and the first tile's visible top stayed blank until the user scrolled.
          // Delay 0.95s: after the title words (~0.72s), description (0.5s) and buttons (0.62s) have started.
          <RevealGroup on="mount" delay={0.95} stagger={0.07} className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
            {approach.map((tile, i) => (
              <RevealItem key={tile.id ?? i} className="grid md:col-span-2 lg:col-span-1">
                <ApproachTile tags={tile.tags} eyebrow={tile.eyebrow} title={tile.title} />
              </RevealItem>
            ))}

            {stats.length ? (
              <div className="flex flex-col gap-4">
                {stats.map((tile, i) => (
                  <RevealItem key={tile.id ?? i} className="grid flex-auto">
                    <StatTile value={tile.value} label={tile.label} tone={tile.tone} />
                  </RevealItem>
                ))}
              </div>
            ) : null}

            {chips.length || quotes.length ? (
              <div className="flex flex-col gap-4">
                {chips.map((tile, i) => (
                  <RevealItem key={tile.id ?? i} className="grid flex-auto">
                    <FeatureChip icon={tile.icon} title={tile.title} text={tile.text} />
                  </RevealItem>
                ))}
                {quotes.map((tile, i) => (
                  <RevealItem key={tile.id ?? i} className="grid flex-auto">
                    <QuoteTile text={tile.text} tone={tile.tone} />
                  </RevealItem>
                ))}
              </div>
            ) : null}
          </RevealGroup>
        ) : null}
      </Container>
    </section>
  )
}
