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
  ],
}
