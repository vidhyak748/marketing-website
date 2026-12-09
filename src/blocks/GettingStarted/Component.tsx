import { Container } from '@/components/container'
import { Draw, Reveal, RevealCard, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import type { GettingStartedBlock } from '@/payload-types'

type Props = Omit<GettingStartedBlock, 'blockType' | 'id' | 'blockName'>

export function GettingStarted({ anchor, heading, steps }: Props) {
  return (
    <section id={anchor || undefined} className="bg-cream pt-0 pb-16 md:pb-20 lg:pb-24">
      <Container>
        {/* One frosted panel; tinted glass with the same hairline edge as the service cards. */}
        <RevealCard
          y={28}
          className="gap-8 rounded-3xl border border-background/70 bg-coral/35 px-6 ring-0 backdrop-blur-xl contrast-more:bg-blush backdrop-saturate-150 [--card-spacing:--spacing(8)] md:gap-10 md:px-10 md:[--card-spacing:--spacing(10)] lg:px-14"
        >
          <div className="flex flex-col gap-2">
            {heading.eyebrow ? (
              <Reveal as="p" y={12} delay={0.1} className="font-serif text-lg text-terracotta italic">
                {heading.eyebrow}
              </Reveal>
            ) : null}
            <SectionHeading
              as="h2"
              heading={heading}
              emphasisClassName="whitespace-nowrap"
              className="text-[clamp(1.75rem,1rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
              reveal={{ delay: 0.2 }}
            />
          </div>

          {/*
            Ordered list for semantics, no visible numbers. Each step draws the connector from its own dot to the
            next one (down on mobile, across on md+) with two real elements (pseudo-elements can't be animated);
            the last step draws none. Steps rise in turn, then each connector draws toward the next.
          */}
          <RevealGroup as="ol" role="list" delay={0.3} stagger={0.12} className="grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step, i) => (
              <RevealItem as="li" key={step.id ?? i} y={16} className="relative pl-8 md:pt-8 md:pl-0">
                {i < steps.length - 1 ? (
                  <>
                    <Draw
                      axis="y"
                      delay={0.6 + i * 0.25}
                      className="absolute top-3 -bottom-8 left-1.5 w-px origin-top bg-terracotta/30 md:hidden"
                    />
                    <Draw
                      axis="x"
                      delay={0.6 + i * 0.25}
                      className="absolute top-1.5 right-[-2.5rem] left-3 hidden h-px origin-left bg-terracotta/30 md:block"
                    />
                  </>
                ) : null}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-0 size-3 rounded-full bg-petal ring-4 ring-cream/60 md:top-0"
                />
                <h3 className="text-base font-medium md:text-lg">{step.title}</h3>
                <p className="mt-1.5 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </RevealCard>
      </Container>
    </section>
  )
}
