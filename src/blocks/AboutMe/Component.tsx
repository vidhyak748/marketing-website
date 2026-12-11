import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { UserIcon } from '@hugeicons/core-free-icons'

import { Container } from '@/components/container'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { toneClasses } from '@/lib/tones'
import { cn } from '@/lib/utils'
import type { AboutMeBlock, Media } from '@/payload-types'

type Props = Omit<AboutMeBlock, 'blockType' | 'id' | 'blockName'>

/** `upload` fields are an id until populated; only render when the doc is present. */
function resolveImage(image: AboutMeBlock['image']): Media | null {
  return image && typeof image === 'object' && image.url ? image : null
}

function PortraitPlaceholder() {
  return (
    <div className="absolute inset-0 isolate flex flex-col items-center justify-center gap-3 pb-16 bg-linear-to-br from-sand via-blush to-coral">
      {/* Soft petal glow, decorative only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-[at_90%_100%] from-petal/40 to-transparent to-70%"
      />
      <span className="grid size-20 place-items-center rounded-full bg-cream/70 text-terracotta ring-1 ring-foreground/10">
        <HugeiconsIcon icon={UserIcon} size={40} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="text-sm font-medium text-muted-foreground">Photo coming soon</span>
    </div>
  )
}

export function AboutMe({ anchor, heading, paragraphs, values, image, highlight }: Props) {
  const photo = resolveImage(image)

  return (
    <section id={anchor || 'about'} className="bg-cream py-12 md:py-16 lg:py-20">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-stretch lg:gap-10 xl:gap-12">
        {/* Text column (left on desktop, first on mobile) */}
        <RevealGroup className="flex flex-col gap-6 lg:justify-center">
          <div className="flex flex-col gap-3">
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
              reveal={{ delay: 0.1 }}
            />
          </div>

          {heading.description || paragraphs?.length ? (
            <div className="flex max-w-[60ch] flex-col gap-4 text-base text-pretty text-muted-foreground lg:max-w-none lg:text-lg">
              {heading.description ? <RevealItem as="p">{heading.description}</RevealItem> : null}
              {paragraphs?.map((item, i) => (
                <RevealItem as="p" key={item.id ?? i}>
                  {item.text}
                </RevealItem>
              ))}
            </div>
          ) : null}

          {values?.length ? (
            // The pills are their own small group: they start just after the copy and pop in one by one.
            <RevealGroup as="ul" delay={0.15} stagger={0.06} className="flex flex-wrap gap-2">
              {values.map((item, i) => (
                <RevealItem as="li" key={item.id ?? i} y={10} scale={0.94}>
                  <Badge className={cn('h-8 px-4 text-sm text-foreground', toneClasses[item.tone])}>{item.label}</Badge>
                </RevealItem>
              ))}
            </RevealGroup>
          ) : null}
        </RevealGroup>

        {/* Photo frame with caption overlay */}
        <Reveal y={28} duration={1} delay={0.1} className="lg:h-full">
          <Card className="relative gap-0 overflow-hidden rounded-3xl p-0 lg:h-full">
            <div className="relative aspect-4/5 sm:aspect-16/11 lg:aspect-auto lg:h-full lg:min-h-[28rem]">
              {/* "Image settle": the picture eases from 1.06x down to 1x inside the clipped frame. */}
              <Reveal y={0} scale={1.06} duration={1.8} className="absolute inset-0">
                {photo?.url ? (
                  <Image
                    src={photo.url}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-[center_30%]"
                  />
                ) : (
                  <PortraitPlaceholder />
              )}
              </Reveal>
            </div>

            {highlight?.title ? (
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-1 bg-linear-to-t from-primary/85 via-primary/45 to-transparent px-6 pt-20 pb-6 text-center text-primary-foreground md:pb-8">
                <p className="text-xl font-medium md:text-2xl">{highlight.title}</p>
                {highlight.text ? <p className="text-sm opacity-85">{highlight.text}</p> : null}
              </div>
            ) : null}
          </Card>
        </Reveal>
      </Container>
    </section>
  )
}
