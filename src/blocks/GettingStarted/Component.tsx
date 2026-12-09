import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { Card } from '@/components/ui/card'
import type { GettingStartedBlock } from '@/payload-types'

type Props = Omit<GettingStartedBlock, 'blockType' | 'id' | 'blockName'>

export function GettingStarted({ anchor, heading, steps }: Props) {
  return (
    <section id={anchor || undefined} className="bg-cream pt-0 pb-16 md:pb-20 lg:pb-24">
      <Container>
        {/* One frosted panel; tinted glass with the same hairline edge as the service cards. */}
        <Card className="gap-8 rounded-3xl border border-border/50 bg-coral/30 px-6 shadow-lg shadow-foreground/5 ring-1 ring-background/60 backdrop-blur-xl backdrop-saturate-150 [--card-spacing:--spacing(8)] md:gap-10 md:px-10 md:[--card-spacing:--spacing(10)] lg:px-14">
          <div className="flex flex-col gap-2">
            {heading.eyebrow ? <p className="font-serif text-lg text-terracotta italic">{heading.eyebrow}</p> : null}
            <SectionHeading
              as="h2"
              heading={heading}
              emphasisClassName="whitespace-nowrap"
              className="text-[clamp(1.75rem,1rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
            />
          </div>

          {/*
            Ordered list for semantics, no visible numbers. Each li draws the connector from its own dot to the
            next one (down on mobile, across on md+) and the last li draws none.
          */}
          <ol role="list" className="grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step, i) => (
              <li
                key={step.id ?? i}
                className="relative pl-8 before:absolute before:top-3 before:-bottom-8 before:left-1.5 before:w-px before:bg-terracotta/30 last:before:hidden md:pt-8 md:pl-0 md:before:top-1.5 md:before:right-[-2.5rem] md:before:bottom-auto md:before:left-3 md:before:h-px md:before:w-auto"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-0 size-3 rounded-full bg-petal ring-4 ring-cream/60 md:top-0"
                />
                <h3 className="text-base font-medium md:text-lg">{step.title}</h3>
                <p className="mt-1.5 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </Card>
      </Container>
    </section>
  )
}
