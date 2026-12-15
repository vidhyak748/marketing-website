import { AppointmentForm } from '@/blocks/AppointmentRequest/Form'
import type { BlockContext } from '@/blocks/context'
import { Container } from '@/components/container'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { Card } from '@/components/ui/card'
import { dayOptions, slotsByDay } from '@/lib/schedule'
import type { AppointmentRequestBlock } from '@/payload-types'
import { getGlobal } from '@/utilities/getGlobal'

type Props = Omit<AppointmentRequestBlock, 'blockType' | 'id' | 'blockName'> & { context?: BlockContext }

export async function AppointmentRequest({
  anchor,
  heading,
  labels,
  messages,
  sessionForOptions,
  extraConcernOptions,
  languageOptions,
  messageTemplate,
  context,
}: Props) {
  const settings = await getGlobal('siteSettings')

  // Hours offered come from the page's session schedules; only days that have at least one slot are selectable.
  const slots = slotsByDay(context?.schedules ?? [])
  const days = dayOptions.filter((day) => slots[day.value].length > 0).map(({ value, label }) => ({ value, label }))
  if (days.length === 0) return null

  return (
    <section className="bg-background pt-0 pb-16 md:pb-20 lg:pb-24">
      <Container>
        {/* One gentle reveal of the card; the form inside is never delayed or hidden separately, so it is usable at once. */}
        <Reveal y={28} duration={0.9}>
          <Card
            id={anchor || 'appointment'}
            className="gap-8 rounded-3xl border border-border bg-cream px-6 ring-0 [--card-spacing:--spacing(7)] md:gap-10 md:px-10 md:[--card-spacing:--spacing(10)] lg:px-12"
          >
            <div className="flex flex-col gap-3">
              {heading.eyebrow ? <p className="font-serif text-lg text-terracotta italic">{heading.eyebrow}</p> : null}
              <SectionHeading
                as="h2"
                heading={heading}
                emphasisClassName="whitespace-nowrap"
                className="text-[clamp(1.75rem,1rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
              />
              {heading.description ? (
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{heading.description}</p>
              ) : null}
            </div>

            <AppointmentForm
              days={days}
              slotsByDay={slots}
              labels={labels}
              messages={messages}
              sessionForOptions={sessionForOptions.map(({ label, value }) => ({ label, value }))}
              concernOptions={[...(extraConcernOptions ?? []), ...(context?.areaTitles ?? [])]}
              languageOptions={languageOptions}
              messageTemplate={messageTemplate}
              practitionerName={settings.practitionerName}
              whatsappNumber={settings.whatsappNumber ?? ''}
            />
          </Card>
        </Reveal>
      </Container>
    </section>
  )
}
