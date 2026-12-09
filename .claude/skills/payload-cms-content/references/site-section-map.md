# Proposed block map for this site's designed sections

**This is a proposal**, derived from four design screenshots (home hero; Areas of support; Services + Getting started; Session timings + Request an appointment). Follow it unless the user or the design says otherwise, and update this file when the design changes. Use the conventions in `../SKILL.md` (plain-object configs, hand-mirrored types, fixtures, data seam).

Contents: shared fields · globals · hero · aboutMe · areasOfSupport · services · gettingStarted · sessionTimings · appointmentRequest · source copy

## Shared fields (`src/fields/`)
- **`sectionHeading`** (group named `heading`): `eyebrow` (text, optional — the small italic terracotta label, e.g. "How I can help"), `before` (text), `emphasis` (text — rendered `font-serif italic`), `after` (text, optional), `description` (textarea, optional). Covers every heading in the design: "Areas of *support*", "Services *offered*", "Getting started is *simple*", "Request an *appointment*", "Session *timings*", and the hero "A space to be *heard, understood* & supported".
- **`link` / `linkGroup`**: the template's shapes (see cheatsheet). WhatsApp/tel/mailto = `type: 'custom'`.
- **`tone`** (select): `blush | sand | coral | apricot` → component maps to the `bg-blush` / `bg-sand` / `bg-coral` / `bg-apricot` tokens from `globals.css`. Also `background` (select `white | cream`) on blocks whose section background differs.
- Numbering ("01", "02"…) is derived from array index in the component, never stored.

## Globals
- **`siteSettings`**: `practitionerName`, `credentials`, `whatsappNumber`, `phone`, `email`, `languages` (array of text), `availabilityNote`. Contact details are unknown — leave clearly-fake placeholders in the fixture and ask the user for real values; never invent a phone number.
- **`header`** / **`footer`**: `navItems` array of `link` (template shape).

## Hero — a `hero` group field on `pages`, not a block
`type` select (`none | bento`; add variants only when one is designed), `badge` (text: practitioner · credentials line), `heading` (sectionHeading), `links` (linkGroup, max 2: primary "Book an appointment", outline "Get in touch"), `tiles` (blocks field with small blocks):
- `approachTile`: `tags` (array of text; first styled outline, second filled), `eyebrow` ("Our approach"), `title`, optional background `media`.
- `statTile`: `value` ("2", "7 days"), `label`, `tone`.
- `featureChip`: `icon` (select), `title`, `text`.
- `quoteTile`: `text` (serif italic), `tone`.
- ~~`photoTile`~~ — dropped: the user removed the practitioner photo from the hero (2026-12-09). Desktop bento is 3 equal columns: approach | stats | chips + quote.
Decorative flowers/asterisk ornaments are presentational and are handled separately by the user — do not add them to the hero unasked.

## `aboutMe` block (built; first `layout` block)
`anchor` (text, default `about`, rendered as the section `id`; the header nav links to `#about`), `heading` (sectionHeading), `paragraphs` array `{ text: textarea }`, `values` array `{ label, tone }` (rendered as Badge pills), `image` (`upload` -> `media`, optional; a "Photo coming soon" placeholder renders when empty; fixture currently uses a placeholder stock photo `public/media/about-portrait.webp`, 1200x1200 WebP), `highlight` group `{ title, text }` (name + role caption centred over a gradient at the bottom of the photo). Layout (redesigned 2026-12-09 from a speaker-hero reference the user supplied): text column left (eyebrow, heading, paragraphs, pills), one framed photo card right with the caption overlay; 6fr/5fr split on lg+, stacked text-then-photo below lg; photo aspect 4/3 -> 16/11 (sm) -> square (lg) -> 4/3 (2xl). Rejected earlier: the mockup's two arched frames, and a portrait-with-floating-card variant. Files: `src/blocks/AboutMe/{config.ts,Component.tsx}`; heading rendering shared via `src/components/section-heading.tsx`; tone options via `src/fields/tone.ts`, tone classes via `src/lib/tones.ts`.

## `areasOfSupport` block
`heading` (sectionHeading), `items` array `{ title, tone }`. Currently 9 items. Items are plain titles; if later each needs a detail page, change to a relationship — don't pre-build that.

## `services` block
`heading`, `items` array `{ title, description, icon (select), tone, badge (text, optional — e.g. "Core approach") }`. Six items.

## `gettingStarted` block
`heading`, `steps` array `{ title, description }` (three). Renders in the tinted panel under services; separate block so editors can reorder or reuse it.

## `sessionTimings` block
`heading`, `schedules` array `{ label ("Weekdays"/"Weekends"), days (select, hasMany: mon..sun), startTime, endTime (numbers, 24h hour), slotMinutes (default 60), note, tone }`. Display strings ("7:00 PM – 10:00 PM", "3 sessions each evening", the highlighted day dots) are derived from these fields, not stored.

## `appointmentRequest` block (client component inside)
Fields: `heading`, `description`, `sessionForOptions` (array `{ label, value }` — "Myself", child, etc.), `concernOptions` (array of text — mirror areas of support, plus "Not sure yet"), `languageOptions` (array of text — English, Malayalam), `messageTemplate` (textarea with `{name}`, `{day}`, `{time}`, `{for}`, `{concern}`, `{language}` placeholders), button labels. WhatsApp number comes from `siteSettings`, available hours come from the `sessionTimings` schedules — pass both in as props from the page, so there's one source of truth. It builds a `wa.me` link client-side; it does not post to a server, and should not become a form-builder form unless the user asks for stored submissions.

## Source copy (transcribed from the screenshots; reproduce verbatim in fixtures)
- **About me** — anchor `about`; eyebrow "A little about me", heading "A calm, *personal space* to talk things through". Paragraphs: "I am a Consultant Psychologist with an MSc in Clinical Psychology and experience supporting people through emotional, behavioural, developmental and psychological challenges." / "I believe everyone deserves a safe, non-judgmental place to express themselves, understand their emotions and work towards personal growth. My approach starts with understanding you as an individual and offering support shaped around your needs." Values: Safe (blush), Supportive (sand), Non-judgmental (blush), Personalised (sand). Highlight card: "MSc Clinical Psychology" / "Consultant Psychologist · Malayalam & English". Photo: none yet.
- **Hero**: badge "Aswathy Venu · MSc Clinical Psychology · Consultant Psychologist"; heading "A space to be *heard, understood* & supported"; description "Compassionate, personalised psychological support for individuals, children and families — in Malayalam or English, seven days a week."; buttons "Book an appointment", "Get in touch". Tiles: tags "therapy", "wellbeing" / "Our approach" "Being present: gentle, evidence-based care"; stat "2" "Languages · Malayalam & English"; stat "7 days" "Sessions available every week"; chip "CBT & Mindfulness" "Core therapeutic approach"; chip "Children to adults" "Individual, child & parent support"; quote "Safe. Supportive. Non-judgmental."
- **Areas of support** — eyebrow "How I can help", heading "Areas of *support*", description "Whatever you are carrying, you do not have to work it out alone. Here are some of the concerns I work with." Items: Anxiety and Stress Management; Emotional and Mood-related Concerns; Relationship and Interpersonal Difficulties; Self-Esteem and Confidence; Anger and Emotional Regulation; Behavioural Concerns; Child and Adolescent Development; Academic and Learning-related Difficulties; Personal Growth and Adjustment.
- **Services** — eyebrow "What you can expect", heading "Services *offered*". Individual Counselling — "One-to-one sessions in a private, unhurried space to explore what you are feeling and why."; Psychological Support — "Steady, compassionate support through stressful, uncertain or emotionally heavy periods."; CBT & Mindfulness Based Techniques [badge "Core approach"] — "Practical, evidence-based tools to understand thought patterns, calm the mind and build lasting coping skills."; Child and Adolescent Guidance — "Age-appropriate support for emotional, developmental and school-related concerns."; Parent Counselling — "Guidance for parents to understand their child's needs and respond with confidence and care."; Behavioural Intervention — "Structured strategies to understand behaviour and encourage positive, lasting change."
- **Getting started** — heading "Getting started is *simple*": 1 "Reach out" — "Send a request on WhatsApp, call or write an email. Share a little about what you are looking for."; 2 "Choose a time" — "Pick a one-hour slot that suits you, on weekday evenings or across the weekend."; 3 "Begin your session" — "Meet in a calm, confidential space in Malayalam or English and set the pace together."
- **Session timings** — eyebrow "Find your time", heading "Session *timings*", description "Sessions run every day of the week in one-hour slots. Choose a day and time below and send your request in a few taps." Weekdays: 7:00 PM – 10:00 PM, "Monday to Friday · 3 sessions each evening". Weekends: 9:00 AM – 5:00 PM, "Saturday and Sunday · 8 sessions each day".
- **Request an appointment** — heading "Request an *appointment*", "Your request goes to Aswathy on WhatsApp. A session is confirmed once she replies." Steps: "1 · Choose a day", "2 · Choose a time" (hint "Pick a day first to see the available hours."), "3 · Tell Aswathy a little about you" with fields Your name (placeholder "Enter your name"), Session is for (default "Myself"), Main concern (default "Not sure yet"), Preferred language (default "English"). Buttons "Send request on WhatsApp", "Copy request"; helper "Choose a day and time, then add your name."
