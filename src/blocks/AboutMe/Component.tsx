import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mortarboard01Icon, UserIcon } from '@hugeicons/core-free-icons'

import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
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
    <section id={anchor || 'about'} className="bg-cream py-16 md:py-20 lg:py-24">
      <Container className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 lg:gap-16 xl:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] xl:gap-20">
        {/* Image column */}
        <div className="mx-auto w-full max-w-md md:mx-0 md:max-w-none">
          {/* Padding reserves room for the backdrop panel and floating card, so nothing sits outside the column. */}
          <div className="relative pr-4 pb-12 sm:pr-6">
            <div aria-hidden="true" className="absolute top-6 right-0 bottom-0 left-6 rounded-3xl bg-blush" />

            <AspectRatio ratio={4 / 5} className="overflow-hidden rounded-3xl bg-blush">
              {photo?.url ? (
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 32rem, (min-width: 448px) 28rem, 100vw"
                  className="object-cover"
                />
              ) : (
                <PortraitPlaceholder />
              )}
            </AspectRatio>

            {highlight?.title ? (
              <Card
                size="sm"
                className="absolute right-0 bottom-4 w-72 md:w-56 lg:w-72 max-w-[calc(100%-1rem)] shadow-lg shadow-foreground/10"
              >
                <CardContent className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-petal/25 text-terracotta md:hidden lg:grid">
                    <HugeiconsIcon icon={Mortarboard01Icon} size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <CardTitle className="text-base font-semibold">{highlight.title}</CardTitle>
                    {highlight.text ? <CardDescription>{highlight.text}</CardDescription> : null}
                  </div>
                </CardContent>
              </Card>
            ) : null}
          </div>
        </div>

        {/* Text column */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {heading.eyebrow ? <p className="font-serif text-xl text-terracotta italic">{heading.eyebrow}</p> : null}
            <SectionHeading
              as="h2"
              heading={heading}
              className="text-[clamp(2rem,1.2rem+3vw,3.5rem)] leading-[1.1] font-medium tracking-tight text-balance lg:text-wrap"
            />
          </div>

          {heading.description || paragraphs?.length ? (
            <div className="flex max-w-[60ch] flex-col gap-4 text-base text-pretty text-muted-foreground lg:text-lg">
              {heading.description ? <p>{heading.description}</p> : null}
              {paragraphs?.map((item, i) => <p key={item.id ?? i}>{item.text}</p>)}
            </div>
          ) : null}

          {values?.length ? (
            <ul className="flex flex-wrap gap-2">
              {values.map((item, i) => (
                <li key={item.id ?? i}>
                  <Badge className={cn('h-8 px-4 text-sm text-foreground', toneClasses[item.tone])}>{item.label}</Badge>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
