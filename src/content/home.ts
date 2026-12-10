import type { AreasOfSupportBlock, Page } from '@/payload-types'

/** Declared once: feeds both the Areas of support cells and the appointment form's "Main concern" options. */
const areasOfSupportItems: AreasOfSupportBlock['items'] = [
  { id: 'stress-anxiety', title: 'Stress & Anxiety Management', icon: 'anxiety', tone: 'blush' },
  { id: 'regulation', title: 'Emotional Regulation & Coping Skills', icon: 'mood', tone: 'sand' },
  { id: 'growth', title: 'Personal Growth', icon: 'growth', tone: 'coral' },
  { id: 'behaviour', title: 'Behavioural Concerns', icon: 'behaviour', tone: 'blush' },
  { id: 'adolescent', title: 'Adolescent Concerns', icon: 'adolescent', tone: 'apricot' },
  { id: 'transitions', title: 'Life Transitions & Adjustment Difficulties', icon: 'transition', tone: 'sand' },
  { id: 'self-esteem', title: 'Low Self-Esteem & Self-Confidence', icon: 'confidence', tone: 'coral' },
  { id: 'relationships', title: 'Relationship & Interpersonal Concerns', icon: 'relationship', tone: 'blush' },
]

export const home: Page = {
  id: 'home',
  title: 'Home',
  slug: 'home',
  _status: 'published',
  createdAt: '2026-12-09T00:00:00.000Z',
  updatedAt: '2026-12-09T00:00:00.000Z',
  publishedAt: '2026-12-09T00:00:00.000Z',
  meta: {
    title: 'Vidhya K · Consultant Psychologist & Therapist',
    description:
      'Compassionate, personalised psychological support for individuals and adolescents, in Malayalam or English. Sessions available seven days a week.',
  },
  hero: {
    type: 'bento',
    badge: 'Vidhya K · MSc Applied Psychology · Consultant Psychologist & Therapist',
    ornaments: [
      {
        placement: 'left',
        image: {
          id: 'hero-petal',
          alt: '',
          url: '/media/hero-petal-tonal.webp',
          width: 320,
          height: 320,
          createdAt: '2026-12-09T00:00:00.000Z',
          updatedAt: '2026-12-09T00:00:00.000Z',
        },
      },
      {
        placement: 'topRight',
        image: {
          id: 'hero-blossom',
          alt: '',
          url: '/media/hero-blossom-tonal.webp',
          width: 320,
          height: 320,
          createdAt: '2026-12-09T00:00:00.000Z',
          updatedAt: '2026-12-09T00:00:00.000Z',
        },
      },
      {
        placement: 'bottomRight',
        image: {
          id: 'hero-star',
          alt: '',
          url: '/media/hero-star-tonal.webp',
          width: 320,
          height: 320,
          createdAt: '2026-12-09T00:00:00.000Z',
          updatedAt: '2026-12-09T00:00:00.000Z',
        },
      },
    ],
    heading: {
      before: 'A safe space to understand yourself,',
      emphasis: 'navigate emotions',
      after: 'and grow at your own pace',
      description:
        'Compassionate, personalised psychological support for adults and adolescents — in Malayalam or English, seven days a week.',
    },
    links: [
      {
        id: 'book',
        link: { type: 'custom', url: '#appointment', label: 'Book an appointment', appearance: 'default' },
      },
      {
        id: 'contact',
        link: { type: 'custom', url: '#contact', label: 'Get in touch', appearance: 'outline' },
      },
    ],
    tiles: [
      {
        id: 'approach',
        blockType: 'approachTile',
        tags: [
          { id: 'therapy', tag: 'therapy' },
          { id: 'wellbeing', tag: 'wellbeing' },
        ],
        eyebrow: 'Our approach',
        title: 'You are the expert on your own life',
      },
      {
        id: 'one-to-one',
        blockType: 'statTile',
        value: 'One-to-one',
        label: 'Personal sessions, one hour each',
        tone: 'coral',
      },
      {
        id: 'ages',
        blockType: 'statTile',
        value: 'Adolescents & adults',
        label: 'Support for teens and grown-ups',
        tone: 'apricot',
      },
      {
        id: 'languages',
        blockType: 'featureChip',
        icon: 'language',
        title: 'Malayalam & English',
        text: 'Sessions in two languages',
      },
      {
        id: 'days',
        blockType: 'featureChip',
        icon: 'calendar',
        title: '7 days a week',
        text: 'Sessions available every week',
      },
      {
        id: 'quote',
        blockType: 'quoteTile',
        text: 'Safe. Supportive. Non-judgmental.',
        tone: 'blush',
      },
    ],
  },
  layout: [
    {
      id: 'about',
      blockType: 'aboutMe',
      anchor: 'about',
      heading: {
        eyebrow: 'About me',
        before: 'A calm,',
        emphasis: 'personal space',
        after: 'to talk things through',
      },
      paragraphs: [
        {
          id: 'intro',
          text: 'Hello, I am Vidhya, a consultant psychologist and therapist with an M.Sc. in Applied Psychology and training in the Fundamentals of Counselling.',
        },
        {
          id: 'belief',
          text: "I believe you are the expert on your own life. Therapy with me is not about fixing you — it's about sitting with what feels stuck, hidden or hard to hold, and finding space to listen.",
        },
        {
          id: 'approach',
          text: "My approach is primarily person-centred, focusing on understanding each individual's unique experiences, emotional needs and personal strengths.",
        },
      ],
      values: [
        { id: 'safe', label: 'Safe', tone: 'blush' },
        { id: 'supportive', label: 'Supportive', tone: 'sand' },
        { id: 'non-judgmental', label: 'Non-judgmental', tone: 'blush' },
        { id: 'personalised', label: 'Personalised', tone: 'sand' },
        { id: 'active-listening', label: 'Active listening', tone: 'blush' },
      ],
      image: {
        id: 'about-portrait',
        alt: 'Portrait of a smiling therapist leaning against a wall in a bright room (placeholder stock photo)',
        url: '/media/about-portrait.webp',
        width: 1200,
        height: 1200,
        createdAt: '2026-12-09T00:00:00.000Z',
        updatedAt: '2026-12-09T00:00:00.000Z',
      },
      highlight: {
        title: 'Vidhya K',
        text: 'MSc Applied Psychology · Consultant Psychologist & Therapist',
      },
    },
    {
      id: 'support',
      blockType: 'areasOfSupport',
      anchor: 'support',
      heading: {
        eyebrow: 'How I can help',
        before: 'Areas of',
        emphasis: 'support',
        description:
          'Whatever you are carrying, you do not have to work it out alone. Here are some of the concerns I work with.',
      },
      items: areasOfSupportItems,
      cta: {
        text: 'Not sure where you fit?',
        link: { type: 'custom', url: '#appointment', label: 'Book a session' },
      },
    },
    {
      id: 'services',
      blockType: 'services',
      anchor: 'services',
      heading: {
        eyebrow: 'What you can expect',
        before: 'Services',
        emphasis: 'offered',
      },
      backgroundImage: {
        id: 'services-bg',
        alt: '',
        url: '/media/services-bg-tonal.webp',
        width: 1344,
        height: 768,
        createdAt: '2026-12-09T00:00:00.000Z',
        updatedAt: '2026-12-09T00:00:00.000Z',
      },
      items: [
        {
          id: 'individual',
          title: 'Individual Therapy',
          description: 'One-to-one psychological support',
          icon: 'counselling',
          tone: 'coral',
        },
        {
          id: 'adolescent',
          title: 'Adolescent Support',
          description: 'A listening space for teens navigating emotional, behavioural and adjustment concerns.',
          icon: 'adolescent',
          tone: 'apricot',
        },
        {
          id: 'coping',
          title: 'Stress & Emotional Coping',
          description: 'Building emotional regulation and practical coping skills for stress and anxiety.',
          icon: 'support',
          tone: 'sand',
        },
        {
          id: 'growth',
          title: 'Personal Growth & Life Transitions',
          description: 'Support with self-esteem, confidence and the changes that ask you to adjust.',
          icon: 'growth',
          tone: 'blush',
        },
      ],
    },
    {
      id: 'getting-started',
      blockType: 'gettingStarted',
      heading: {
        before: 'Getting started is',
        emphasis: 'simple',
      },
      steps: [
        {
          id: 'reach-out',
          title: 'Reach out',
          description:
            'Send a request on WhatsApp, give a call or write an email. Share a little about what you are looking for, and Vidhya will reply to plan the next step with you.',
        },
        {
          id: 'choose-time',
          title: 'Choose a time',
          description:
            'Pick a one-hour slot that suits you, from 11 AM to 7 PM on weekdays or until 10 PM at weekends. Sessions run every day, so choose what fits your week.',
        },
        {
          id: 'begin',
          title: 'Begin your session',
          description:
            'Start with a conversation. Share what you are experiencing in a supportive space where you can feel heard and understood. Sessions are available in Malayalam and English.',
        },
      ],
    },
    {
      id: 'sessions',
      blockType: 'sessionTimings',
      anchor: 'sessions',
      heading: {
        eyebrow: 'Find your time',
        before: 'Session',
        emphasis: 'timings',
        description:
          'Sessions run every day of the week in one-hour slots. Choose a day and time below and send your request in a few taps.',
      },
      schedules: [
        {
          id: 'weekdays',
          label: 'Weekdays',
          days: ['mon', 'tue', 'wed', 'thu', 'fri'],
          startHour: 11,
          endHour: 19,
          slotMinutes: 60,
          tone: 'blush',
        },
        {
          id: 'weekends',
          label: 'Weekends',
          days: ['sat', 'sun'],
          startHour: 11,
          endHour: 22,
          slotMinutes: 60,
          tone: 'sand',
        },
      ],
    },
    {
      id: 'appointment',
      blockType: 'appointmentRequest',
      anchor: 'appointment',
      heading: {
        before: 'Request an',
        emphasis: 'appointment',
        description: 'All sessions are held online. Your request goes to Vidhya on WhatsApp, and a session is confirmed once she replies.',
      },
      labels: {
        dayLegend: 'Choose a day',
        timeLegend: 'Choose a time',
        timeHint: 'Pick a day first to see the available hours.',
        aboutLegend: 'Tell Vidhya a little about you',
        nameLabel: 'Your name',
        namePlaceholder: 'Enter your name',
        sessionForLabel: 'Session is for',
        concernLabel: 'Main concern',
        languageLabel: 'Preferred language',
        sendButton: 'Send request on WhatsApp',
        copyButton: 'Copy request',
        // Invented copy below (not in the design): button state and reassurance line.
        copiedButton: 'Copied',
        helperText: 'Opens WhatsApp with your message ready. Nothing is sent until you press send there.',
      },
      messages: {
        // Invented copy: validation and status messages.
        dayRequired: 'Please choose a day.',
        timeRequired: 'Please choose a time.',
        nameRequired: 'Please enter your name.',
        nameTooShort: 'Name should be at least 2 characters.',
        nameTooLong: 'Name should be 60 characters or fewer.',
        whatsappMissing:
          "WhatsApp booking isn't set up yet. Please use Copy request and send it to us directly.",
        copyFailed: "We couldn't copy automatically. Please select the text below and copy it yourself.",
      },
      // Invented option lists (the design only shows the defaults "Myself", "Not sure yet", "English").
      sessionForOptions: [
        { id: 'myself', label: 'Myself', value: 'myself' },
        { id: 'teenager', label: 'My teenager', value: 'teenager' },
        { id: 'someone-else', label: 'Someone else', value: 'someone-else' },
      ],
      concernOptions: ['Not sure yet', ...areasOfSupportItems.map((item) => item.title)],
      languageOptions: ['English', 'Malayalam'],
      // Invented message wording.
      messageTemplate:
        'Hello {practitioner}, I would like to request a session.\n\nName: {name}\nDay: {day}\nTime: {time}\nSession is for: {for}\nMain concern: {concern}\nPreferred language: {language}\n\nPlease let me know if this slot is available. Thank you!',
    },
    {
      id: 'contact',
      blockType: 'contact',
      anchor: 'contact',
      heading: {
        eyebrow: "Let's talk",
        before: 'Contact for',
        emphasis: 'appointments',
        // Invented supporting line (not in the design).
        description: 'Reach out whichever way feels easiest: a call, an email or a message.',
      },
      labels: {
        phoneLabel: 'Phone',
        callAction: 'Call',
        copyPhoneAction: 'Copy number',
        emailLabel: 'Email',
        emailAction: 'Write an email',
        copyEmailAction: 'Copy email',
        // Invented: button state after copying.
        copiedLabel: 'Copied',
      },
      languages: {
        // "Sessions in" is invented as a small label; the value and sentence are from the design.
        label: 'Sessions in',
        value: 'Malayalam & English',
        text: 'Sessions are offered in either language, whichever feels most natural for you.',
      },
    },
  ],
}
