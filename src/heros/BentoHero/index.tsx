import Image from 'next/image'

import { CMSLink } from '@/components/cms-link'
import { Container } from '@/components/container'
import { Float } from '@/components/motion/float'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import type { Page } from '@/payload-types'
import { cn } from '@/lib/utils'
import { getMedia } from '@/utilities/getMedia'

import { ApproachTile } from './ApproachTile'
import { FeatureChip } from './FeatureChip'
import { QuoteTile } from './QuoteTile'
import { StatTile } from './StatTile'

type HeroTile = NonNullable<Page['hero']['tiles']>[number]
type HeroOrnamentPlacement = NonNullable<Page['hero']['ornaments']>[number]['placement']

/** Decorative symbols sit in the empty space either side of the centred heading (md+ only). */
const ornamentClasses: Record<HeroOrnamentPlacement, string> = {
  // Phones: small symbols in the side gaps of the centred heading lines and above the badge.
  // md+: the free space beside the badge row (left, top right) and the button row (bottom right).
  left: 'top-[5.75rem] -left-5 size-10 -rotate-12 min-[400px]:size-11 md:top-0 md:left-[3%] md:size-14 lg:left-[6%] lg:size-16 xl:-top-2 xl:size-20 2xl:left-[10%] 2xl:size-24',
  topRight:
    'top-[9rem] -right-4 size-10 rotate-6 md:top-6 md:right-[3%] md:size-12 lg:right-[6%] lg:size-14 xl:top-1 xl:size-16 2xl:right-[10%] 2xl:size-20',
  bottomRight:
    '-top-10 right-0 size-8 rotate-12 md:top-auto md:right-[8%] md:bottom-0 md:size-10 lg:right-[14%] lg:size-12 xl:size-14 2xl:right-[18%] 2xl:size-16',
  // Art rooted on the hero's bottom edge either side of the closing statement (positioned against the section), deliberately
  // asymmetric: a tall sprig on the left, a smaller, lower stone stack on the right. Hidden on phones: the statement spans the width.
  baseLeft: 'bottom-0 hidden sm:block sm:left-[2%] sm:size-36 md:size-44 lg:left-[6%] lg:size-52 xl:left-[9%] 2xl:left-[14%] 2xl:size-60',
  baseRight: 'bottom-0 hidden sm:block sm:right-[3%] sm:size-32 md:size-40 lg:right-[7%] lg:size-48 xl:right-[10%] 2xl:right-[15%] 2xl:size-56',
}

const isBase = (placement: HeroOrnamentPlacement) => placement === 'baseLeft' || placement === 'baseRight'

function pick<T extends HeroTile['blockType']>(tiles: HeroTile[], type: T) {
  return tiles.filter((tile): tile is Extract<HeroTile, { blockType: T }> => tile.blockType === type)
}

export function BentoHero({ badge, heading, links, ornaments, tiles }: Page['hero']) {
  const all = tiles ?? []
  // `upload` fields are an id until populated; only render the artwork that is present.
  const art = (ornaments ?? []).map((ornament) => ({ ...ornament, image: getMedia(ornament.image) }))
  // Facts keep the editor's order (chips and stats interleaved); the closing statement is approach, then quote.
  const facts = all.filter(
    (tile): tile is Extract<HeroTile, { blockType: 'featureChip' | 'statTile' }> =>
      tile.blockType === 'featureChip' || tile.blockType === 'statTile',
  )
  const approach = pick(all, 'approachTile')[0]
  const quote = pick(all, 'quoteTile')[0]

  return (
    <section className="relative isolate py-10 max-md:pt-14 max-md:pb-12 md:py-14 lg:py-16">
      {/* Base art: rooted on the bottom edge. The sprig sways from its stem (origin-bottom); the stones stay still. */}
      {art.map(({ image, placement, id }, i) =>
        image?.url && isBase(placement) ? (
          <Float
            key={id ? `${id}-${placement}` : i}
            className={cn('pointer-events-none absolute -z-10 origin-bottom select-none [&>span]:origin-bottom', ornamentClasses[placement])}
            duration={placement === 'baseLeft' ? 8 : 9.5}
            delay={1.2 + (placement === 'baseLeft' ? 0 : 0.2)}
            distance={0}
            tilt={placement === 'baseLeft' ? 1.5 : 0}
          >
            <Image
              src={image.url}
              alt=""
              aria-hidden="true"
              width={image.width ?? 520}
              height={image.height ?? 520}
              sizes="(min-width: 1536px) 240px, (min-width: 1024px) 208px, (min-width: 768px) 176px, 144px"
              className="size-full object-contain object-bottom"
            />
          </Float>
        ) : null,
      )}
      <Container className="flex flex-col items-center gap-10 max-md:gap-14 md:gap-12">
        <div className="relative flex w-full flex-col items-center gap-6 text-center max-md:gap-9">
          {art.map(({ image, placement, id }, i) =>
            image?.url && !isBase(placement) ? (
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
              className="max-w-[16em] max-md:leading-[1.15] text-[1.875rem] sm:text-[clamp(2rem,1rem+3.75vw,4rem)] leading-[1.08] font-medium tracking-tight text-balance"
              reveal={{ on: 'mount', delay: 0.12 }}
            />
          ) : null}

          {heading?.description ? (
            <Reveal as="p" on="mount" delay={0.5} className="mt-2 max-w-[60ch] text-base text-pretty text-muted-foreground max-md:mt-3 max-md:leading-relaxed md:mt-4 md:text-lg">
              {heading.description}
            </Reveal>
          ) : null}

          {links?.length ? (
            <Reveal on="mount" delay={0.62} className="flex w-full flex-col gap-3 max-md:mt-3 sm:w-auto sm:flex-row">
              {links.map(({ link, id }, i) => (
                <CMSLink key={id ?? i} link={link} size="lg" className="h-11 px-6" />
              ))}
            </Reveal>
          ) : null}
        </div>

        {facts.length || approach || quote ? (
          // On mount, not in view: it sits right under the buttons, so waiting for a scroll threshold left it blank.
          // Delay 0.95s: after the title words (~0.72s), description (0.5s) and buttons (0.62s) have started.
          <RevealGroup on="mount" delay={0.95} stagger={0.07} className="flex w-full flex-col items-center">
            {facts.length ? (
              <ul
                role="list"
                // Phones: one chip per line, centred. sm+: chips wrap in centred rows (one row on wide screens).
                className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-2.5 sm:max-[1439px]:max-w-[42rem]"
              >
                {facts.map((tile, i) => (
                  <RevealItem as="li" key={tile.id ?? i}>
                    {tile.blockType === 'featureChip' ? (
                      <FeatureChip index={i} icon={tile.icon} title={tile.title} text={tile.text} />
                    ) : (
                      <StatTile index={i} value={tile.value} label={tile.label} tone={tile.tone} />
                    )}
                  </RevealItem>
                ))}
              </ul>
            ) : null}

            {approach || quote ? (
              <div
                className={cn(
                  'mx-auto flex w-full max-w-2xl flex-col items-center gap-3 text-center',
                  facts.length ? 'mt-12 md:mt-16' : null,
                )}
              >
                {approach ? (
                  <RevealItem className="w-full">
                    <ApproachTile tags={approach.tags} eyebrow={approach.eyebrow} title={approach.title} />
                  </RevealItem>
                ) : null}
                {quote ? (
                  <RevealItem className="w-full">
                    <QuoteTile text={quote.text} tone={quote.tone} />
                  </RevealItem>
                ) : null}
              </div>
            ) : null}
          </RevealGroup>
        ) : null}
      </Container>
    </section>
  )
}
