import type { Page } from '@/payload-types'

export const home: Page = {
  id: 'home',
  title: 'Home',
  slug: 'home',
  _status: 'published',
  createdAt: '2026-12-09T00:00:00.000Z',
  updatedAt: '2026-12-09T00:00:00.000Z',
  publishedAt: '2026-12-09T00:00:00.000Z',
  meta: {
    title: 'Aswathy Venu · Consultant Psychologist',
    description:
      'Compassionate, personalised psychological support for individuals, children and families, in Malayalam or English.',
  },
  hero: {
    type: 'bento',
    badge: 'Aswathy Venu · MSc Clinical Psychology · Consultant Psychologist',
    heading: {
      before: 'A space to be',
      emphasis: 'heard, understood',
      after: '& supported',
      description:
        'Compassionate, personalised psychological support for individuals, children and families — in Malayalam or English, seven days a week.',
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
        title: 'Being present: gentle, evidence-based care',
      },
      {
        id: 'languages',
        blockType: 'statTile',
        value: '2',
        label: 'Languages · Malayalam & English',
        tone: 'coral',
      },
      {
        id: 'days',
        blockType: 'statTile',
        value: '7 days',
        label: 'Sessions available every week',
        tone: 'apricot',
      },
      {
        id: 'cbt',
        blockType: 'featureChip',
        icon: 'flower',
        title: 'CBT & Mindfulness',
        text: 'Core therapeutic approach',
      },
      {
        id: 'ages',
        blockType: 'featureChip',
        icon: 'heart',
        title: 'Children to adults',
        text: 'Individual, child & parent support',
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
        eyebrow: 'A little about me',
        before: 'A calm,',
        emphasis: 'personal space',
        after: 'to talk things through',
      },
      paragraphs: [
        {
          id: 'intro',
          text: 'I am a Consultant Psychologist with an MSc in Clinical Psychology and experience supporting people through emotional, behavioural, developmental and psychological challenges.',
        },
        {
          id: 'approach',
          text: 'I believe everyone deserves a safe, non-judgmental place to express themselves, understand their emotions and work towards personal growth. My approach starts with understanding you as an individual and offering support shaped around your needs.',
        },
      ],
      values: [
        { id: 'safe', label: 'Safe', tone: 'blush' },
        { id: 'supportive', label: 'Supportive', tone: 'sand' },
        { id: 'non-judgmental', label: 'Non-judgmental', tone: 'blush' },
        { id: 'personalised', label: 'Personalised', tone: 'sand' },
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
        title: 'Aswathy Venu',
        text: 'MSc Clinical Psychology · Consultant Psychologist',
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
      items: [
        { id: 'anxiety', title: 'Anxiety and Stress Management', icon: 'anxiety', tone: 'blush' },
        { id: 'mood', title: 'Emotional and Mood-related Concerns', icon: 'mood', tone: 'sand' },
        { id: 'relationships', title: 'Relationship and Interpersonal Difficulties', icon: 'relationship', tone: 'coral' },
        { id: 'self-esteem', title: 'Self-Esteem and Confidence', icon: 'confidence', tone: 'sand' },
        { id: 'anger', title: 'Anger and Emotional Regulation', icon: 'anger', tone: 'coral' },
        { id: 'behaviour', title: 'Behavioural Concerns', icon: 'behaviour', tone: 'blush' },
        { id: 'child', title: 'Child and Adolescent Development', icon: 'child', tone: 'apricot' },
        { id: 'learning', title: 'Academic and Learning-related Difficulties', icon: 'learning', tone: 'blush' },
        { id: 'growth', title: 'Personal Growth and Adjustment', icon: 'growth', tone: 'sand' },
      ],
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
        url: '/media/services-bg.webp',
        width: 1344,
        height: 768,
        createdAt: '2026-12-09T00:00:00.000Z',
        updatedAt: '2026-12-09T00:00:00.000Z',
      },
      items: [
        {
          id: 'counselling',
          title: 'Individual Counselling',
          description: 'One-to-one sessions in a private, unhurried space to explore what you are feeling and why.',
          icon: 'counselling',
          tone: 'blush',
        },
        {
          id: 'support',
          title: 'Psychological Support',
          description: 'Steady, compassionate support through stressful, uncertain or emotionally heavy periods.',
          icon: 'support',
          tone: 'sand',
        },
        {
          id: 'cbt',
          title: 'CBT & Mindfulness Based Techniques',
          description:
            'Practical, evidence-based tools to understand thought patterns, calm the mind and build lasting coping skills.',
          icon: 'cbt',
          tone: 'coral',
          featured: true,
          featuredLabel: 'Core approach',
        },
        {
          id: 'child',
          title: 'Child and Adolescent Guidance',
          description: 'Age-appropriate support for emotional, developmental and school-related concerns.',
          icon: 'child',
          tone: 'apricot',
        },
        {
          id: 'parent',
          title: 'Parent Counselling',
          description: "Guidance for parents to understand their child's needs and respond with confidence and care.",
          icon: 'parent',
          tone: 'blush',
        },
        {
          id: 'behaviour',
          title: 'Behavioural Intervention',
          description: 'Structured strategies to understand behaviour and encourage positive, lasting change.',
          icon: 'behaviour',
          tone: 'sand',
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
          description: 'Send a request on WhatsApp, call or write an email. Share a little about what you are looking for.',
        },
        {
          id: 'choose-time',
          title: 'Choose a time',
          description: 'Pick a one-hour slot that suits you, on weekday evenings or across the weekend.',
        },
        {
          id: 'begin',
          title: 'Begin your session',
          description: 'Meet in a calm, confidential space in Malayalam or English and set the pace together.',
        },
      ],
    },
  ],
}
