import { CMSLink } from '@/components/cms-link'
import { Container } from '@/components/container'
import { Badge } from '@/components/ui/badge'
import type { HeroTile, Page } from '@/payload-types'

import { ApproachTile } from './ApproachTile'
import { FeatureChip } from './FeatureChip'
import { QuoteTile } from './QuoteTile'
import { StatTile } from './StatTile'

function pick<T extends HeroTile['blockType']>(tiles: HeroTile[], type: T) {
  return tiles.filter((tile): tile is Extract<HeroTile, { blockType: T }> => tile.blockType === type)
}

export function BentoHero({ badge, heading, links, tiles }: Page['hero']) {
  const all = tiles ?? []
  const approach = pick(all, 'approachTile')
  const stats = pick(all, 'statTile')
  const chips = pick(all, 'featureChip')
  const quotes = pick(all, 'quoteTile')

  return (
    <section className="py-10 md:py-14 lg:py-16">
      <Container className="flex flex-col items-center gap-10 md:gap-12">
        <div className="flex flex-col items-center gap-6 text-center">
          {badge ? (
            <Badge
              variant="outline"
              className="h-auto max-w-full border-blush bg-cream px-4 py-1.5 text-sm font-medium whitespace-normal text-terracotta"
            >
              {badge}
            </Badge>
          ) : null}

          {heading ? (
            <h1 className="max-w-[16em] text-[clamp(2.25rem,1.25rem+4.5vw,4.5rem)] leading-[1.08] font-medium tracking-tight text-balance sm:text-wrap">
              {heading.before}{' '}
              <em className="font-serif font-normal italic sm:whitespace-nowrap">{heading.emphasis}</em>
              {heading.after ? <> <span className="whitespace-nowrap">{heading.after}</span></> : null}
            </h1>
          ) : null}

          {heading?.description ? (
            <p className="max-w-[60ch] text-base text-pretty text-muted-foreground md:text-lg">
              {heading.description}
            </p>
          ) : null}

          {links?.length ? (
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              {links.map(({ link, id }, i) => (
                <CMSLink key={id ?? i} link={link} size="lg" className="h-11 px-6" />
              ))}
            </div>
          ) : null}
        </div>

        {all.length ? (
          <div className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
            {approach.map((tile, i) => (
              <ApproachTile
                key={tile.id ?? i}
                tags={tile.tags}
                eyebrow={tile.eyebrow}
                title={tile.title}
                className="md:col-span-2 lg:col-span-1"
              />
            ))}

            {stats.length ? (
              <div className="flex flex-col gap-4">
                {stats.map((tile, i) => (
                  <StatTile key={tile.id ?? i} value={tile.value} label={tile.label} tone={tile.tone} />
                ))}
              </div>
            ) : null}

            {chips.length || quotes.length ? (
              <div className="flex flex-col gap-4">
                {chips.map((tile, i) => (
                  <FeatureChip key={tile.id ?? i} icon={tile.icon} title={tile.title} text={tile.text} />
                ))}
                {quotes.map((tile, i) => (
                  <QuoteTile key={tile.id ?? i} text={tile.text} tone={tile.tone} />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  )
}
