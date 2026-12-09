import { Container } from '@/components/container'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { Card } from '@/components/ui/card'
import { dayOptions, daysLabel, scheduleSummary, timeRange } from '@/lib/schedule'
import { toneClasses } from '@/lib/tones'
import { cn } from '@/lib/utils'
import type { SessionTimingsBlock } from '@/payload-types'

type Props = Omit<SessionTimingsBlock, 'blockType' | 'id' | 'blockName'>

export function SessionTimings({ anchor, heading, schedules }: Props) {
  return (
    <section id={anchor || 'sessions'} className="bg-background pt-16 pb-6 md:pt-20 md:pb-8 lg:pt-24 lg:pb-10">
      <Container>
        <div className="mb-10 flex flex-col gap-3 md:mb-12">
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
          {heading.description ? (
            <Reveal as="p" delay={0.25} className="mt-1 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {heading.description}
            </Reveal>
          ) : null}
        </div>

        <RevealGroup as="ul" role="list" stagger={0.14} className="grid gap-4 md:grid-cols-2 md:gap-6">
          {schedules.map((schedule, i) => (
            <RevealItem as="li" key={schedule.id ?? i} y={24} className="flex">
              <Card
                className={cn(
                  'w-full gap-5 rounded-3xl px-6 ring-0 [--card-spacing:--spacing(6)] md:px-6 md:[--card-spacing:--spacing(6)] lg:px-8 lg:[--card-spacing:--spacing(8)]',
                  toneClasses[schedule.tone],
                )}
              >
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-serif text-3xl leading-tight font-normal lg:text-4xl">{schedule.label}</h3>
                  <p className="text-2xl leading-tight font-medium tracking-tight text-balance lg:text-3xl">
                    {timeRange(schedule)}
                  </p>
                  <p className="text-sm leading-relaxed text-pretty text-foreground/70 lg:text-base">{scheduleSummary(schedule)}</p>
                </div>

                {/* Day dots are decorative; the sentence below carries the same information for screen readers. */}
                <p className="sr-only">Available {daysLabel(schedule.days)}</p>
                {/* Dots pop in one by one once the card is up. */}
                <RevealGroup aria-hidden="true" delay={0.35 + i * 0.14} stagger={0.045} amount={0.5} className="mt-auto flex gap-1.5 lg:gap-2">
                  {dayOptions.map((day) => {
                    const active = schedule.days.includes(day.value)
                    return (
                      <RevealItem
                        as="span"
                        key={day.value}
                        y={0}
                        scale={0.6}
                        duration={0.55}
                        className={cn(
                          'grid size-8 place-items-center rounded-full text-xs font-medium lg:size-9 lg:text-sm',
                          active ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground',
                        )}
                      >
                        {day.short}
                      </RevealItem>
                    )
                  })}
                </RevealGroup>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
