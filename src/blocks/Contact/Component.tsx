import { ContactRow } from '@/blocks/Contact/ContactRow'
import { Container } from '@/components/container'
import { Draw, Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import type { ContactBlock } from '@/payload-types'
import { getGlobal } from '@/utilities/getGlobal'

type Props = Omit<ContactBlock, 'blockType' | 'id' | 'blockName'>

/** Closing section; phone and email come from the `siteSettings` global (single source). */
export async function Contact({ anchor, heading, labels, languages }: Props) {
  const { phone, email } = await getGlobal('siteSettings')

  return (
    <section id={anchor || 'contact'} className="bg-cream pt-16 pb-16 md:pt-20 md:pb-20 lg:pt-28 lg:pb-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-x-16 lg:gap-y-12 xl:gap-x-24">
          <div className="flex flex-col gap-4">
            {heading.eyebrow ? (
              <Reveal as="p" y={12} className="font-serif text-xl text-terracotta italic">
                {heading.eyebrow}
              </Reveal>
            ) : null}
            <SectionHeading
              as="h2"
              heading={heading}
              emphasisClassName="whitespace-nowrap"
              className="text-[clamp(2.75rem,0.5rem+4.6vw,5.5rem)] leading-[0.98] font-medium tracking-tight text-balance"
              reveal={{ delay: 0.1 }}
            />
            {heading.description ? (
              <Reveal as="p" delay={0.35} className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                {heading.description}
              </Reveal>
            ) : null}
          </div>

          {/* Ledger: hairline rules above, between and below the rows. Spans both rows on lg and stretches to the left column's height; each row centres its content. */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            {/* The hairlines are real elements so they can draw in (borders can't be animated); same 1px rules as before. */}
            <Draw className="block h-px w-full origin-left bg-border" />
            <RevealGroup stagger={0.12} delay={0.15}>
              {phone ? (
                <RevealItem y={14}>
                  <ContactRow
                    icon="phone"
                    label={labels.phoneLabel}
                    value={phone}
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    copyText={phone.replace(/[^\d+]/g, '')}
                    actionLabel={labels.callAction}
                    copyLabel={labels.copyPhoneAction}
                    copiedLabel={labels.copiedLabel}
                  />
                </RevealItem>
              ) : null}
              {phone && email ? <Draw delay={0.25} className="block h-px w-full origin-left bg-border" /> : null}
              {email ? (
                <RevealItem y={14}>
                  <ContactRow
                    icon="mail"
                    label={labels.emailLabel}
                    value={email}
                    href={`mailto:${email}`}
                    copyText={email}
                    actionLabel={labels.emailAction}
                    copyLabel={labels.copyEmailAction}
                    copiedLabel={labels.copiedLabel}
                  />
                </RevealItem>
              ) : null}
            </RevealGroup>
            <Draw delay={0.5} className="block h-px w-full origin-left bg-border" />
          </div>

          <Reveal delay={0.1} className="flex max-w-md flex-col gap-2 lg:self-end">
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">{languages.label}</p>
            <p className="font-serif text-3xl leading-tight italic md:text-4xl">{languages.value}</p>
            {languages.text ? (
              <p className="text-base leading-relaxed text-muted-foreground">{languages.text}</p>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
