import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { Chat01Icon, FavouriteIcon, Plant01Icon, Target01Icon, UserIcon } from '@hugeicons/core-free-icons'

import { Container } from '@/components/container'
import { Parallax } from '@/components/motion/parallax'
import { Reveal, RevealCard, RevealGroup } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'
import type { Media, ServicesBlock, Tone } from '@/payload-types'

type Props = Omit<ServicesBlock, 'blockType' | 'id' | 'blockName'>
type ServiceIcon = ServicesBlock['items'][number]['icon']

/** `icon` select value -> hugeicons export. */
const serviceIcons: Record<ServiceIcon, typeof Chat01Icon> = {
  counselling: Chat01Icon,
  support: FavouriteIcon,
  adolescent: UserIcon,
  growth: Plant01Icon,
  behaviour: Target01Icon,
}

/**
 * Toned frosted glass (no shadows): each card is tinted with its tone so it reads
 * against the cream and the art without a drop shadow. Stronger on mobile, where
 * the darker centre of the art sits behind the text. Full literal class names so
 * Tailwind sees them.
 */
const glassClasses: Record<Tone, string> = {
  blush: 'bg-blush/75 hover:bg-blush/85 md:bg-blush/55 md:hover:bg-blush/70',
  sand: 'bg-sand/75 hover:bg-sand/85 md:bg-sand/55 md:hover:bg-sand/70',
  coral: 'bg-coral/60 hover:bg-coral/70 md:bg-coral/45 md:hover:bg-coral/60',
  apricot: 'bg-apricot/70 hover:bg-apricot/80 md:bg-apricot/50 md:hover:bg-apricot/65',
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
      className="relative isolate overflow-hidden bg-cream py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-3 md:mb-12 lg:mb-14">
          {heading.eyebrow ? (
            <Reveal as="p" y={12} className="font-serif text-xl text-terracotta italic">
              {heading.eyebrow}
            </Reveal>
          ) : null}
          <SectionHeading
            as="h2"
            heading={heading}
            emphasisClassName="whitespace-nowrap"
            className="text-[clamp(2.25rem,1rem+3vw,4rem)] leading-[1.05] font-medium tracking-tight text-balance"
            reveal={{ delay: 0.1 }}
          />
        </div>

        {/* The art is positioned against this wrapper, placed off-centre to the right. On lg+ the wrapper is static, so the art is positioned against the section: large, top-right beside the heading, overlapping the right-hand cards; the mask fades every edge so nothing is ever cut with a hard line. */}
        <div className="relative lg:static">
          {art?.url ? (
            // The moving wrapper owns position, stacking and the blend mode, so the multiply still blends with the section
            // (a transformed parent would otherwise isolate a blending child). The edge mask stays on the picture itself.
            <Parallax
              y={36}
              rotate={4}
              className="pointer-events-none absolute inset-0 -z-10 mix-blend-multiply select-none dark:hidden"
            >
              <Image
                src={art.url}
                alt=""
                aria-hidden="true"
                width={art.width ?? 1344}
                height={art.height ?? 768}
                sizes="(min-width: 1024px) 90vw, (min-width: 768px) 130vw, 220vw"
                className="absolute top-1/2 left-[70%] h-[80%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(ellipse_closest-side,black_80%,transparent),linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] [mask-composite:intersect] md:h-auto md:w-[120%] lg:top-0 lg:left-[76%] lg:h-[92%] 2xl:left-[78%] lg:w-auto lg:translate-y-0"
              />
            </Parallax>
          ) : null}

          <RevealGroup as="ul" role="list" stagger={0.09} className="grid gap-4 md:max-[1439px]:grid-cols-2 min-[1440px]:grid-cols-4">
            {items.map((item, i) => {
              const featured = Boolean(item.featured)
              return (
                <li key={item.id ?? i} className="flex">
                  <RevealCard
                    grouped
                    y={24}
                    className={cn(
                      // Glass: toned translucent fill + blur/saturate of what is behind + a 1px light edge. No shadow.
                      'w-full flex-row items-center justify-start gap-4 rounded-3xl border border-background/70 px-5 ring-0 backdrop-blur-xl backdrop-saturate-150 [--card-spacing:--spacing(5)] md:px-6 md:[--card-spacing:--spacing(6)]',
                      'transition-colors duration-300 ease-out motion-reduce:transition-none',
                      featured
                        ? // Featured: warm petal->coral->apricot glass, a different surface in the site palette.
                          'bg-linear-to-br from-petal/75 via-coral/90 to-apricot hover:from-petal/85 contrast-more:bg-coral contrast-more:bg-none'
                        : cn(glassClasses[item.tone], 'contrast-more:border-border contrast-more:bg-background'),
                    )}
                  >
                    {/* One row: icon chip left, title beside it; an optional featured label sits under the title. */}
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-background/70 text-terracotta"
                    >
                      <HugeiconsIcon icon={serviceIcons[item.icon]} size={22} strokeWidth={1.5} />
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="text-lg leading-snug font-medium text-balance">{item.title}</h3>
                      {featured && item.featuredLabel ? (
                        <p className="text-xs font-semibold tracking-wide text-foreground uppercase">{item.featuredLabel}</p>
                      ) : null}
                    </div>
                  </RevealCard>
                </li>
              )
            })}
          </RevealGroup>
        </div>
      </Container>
    </section>
  )
}
