import type { Config } from '@/payload-types'

export const header: Config['globals']['header'] = {
  id: 9,
  brand: 'Unfolding Within',
  byline: 'by Vidhya K',
  logo: {
    id: 12,
    alt: 'Unfolding Within logo',
    url: '/media/brand-mark.webp',
    width: 401,
    height: 401,
    createdAt: '2026-12-10T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
  },
  navItems: [
    { id: 'about', link: { type: 'custom', url: '#about', label: 'About' } },
    { id: 'support', link: { type: 'custom', url: '#support', label: 'Support' } },
    { id: 'services', link: { type: 'custom', url: '#services', label: 'Services' } },
    { id: 'sessions', link: { type: 'custom', url: '#sessions', label: 'Sessions' } },
    { id: 'contact', link: { type: 'custom', url: '#contact', label: 'Contact' } },
  ],
  cta: { type: 'custom', url: '#appointment', label: 'Book a session' },
  createdAt: '2026-12-09T00:00:00.000Z',
  updatedAt: '2026-12-09T00:00:00.000Z',
}

export const footer: Config['globals']['footer'] = {
  id: 10,
  illustration: {
    id: 13,
    alt: 'Decorative illustration of open hands',
    url: '/media/footer-hands-tonal-v2.webp',
    width: 637,
    height: 640,
    createdAt: '2026-12-09T00:00:00.000Z',
    updatedAt: '2026-12-09T00:00:00.000Z',
  },
  quote: "Seeking support isn't a sign of weakness. It's an act of self-understanding.",
  crisisNote:
    'If you are in immediate danger or crisis, please contact your local emergency services or call Tele-MANAS on 14416. Counselling here is not an emergency service.',
  crisisPhone: '14416',
  copyright: '© {year} Vidhya K · MSc Applied Psychology · Consultant Psychologist & Therapist',
  navItems: [
    { id: 'about', link: { type: 'custom', url: '#about', label: 'About' } },
    { id: 'support', link: { type: 'custom', url: '#support', label: 'Support' } },
    { id: 'services', link: { type: 'custom', url: '#services', label: 'Services' } },
    { id: 'sessions', link: { type: 'custom', url: '#sessions', label: 'Sessions' } },
    { id: 'contact', link: { type: 'custom', url: '#contact', label: 'Contact' } },
  ],
  // Invented label.
  backToTopLabel: 'Back to top',
  createdAt: '2026-12-09T00:00:00.000Z',
  updatedAt: '2026-12-09T00:00:00.000Z',
}

export const siteSettings: Config['globals']['siteSettings'] = {
  id: 11,
  practitionerName: 'Vidhya',
  // International format, digits only, no "+". Same number as the phone. Leave empty to switch WhatsApp booking off.
  whatsappNumber: '918921009325',
  // Display form; the tel: link and the copied text are derived by removing the spaces.
  phone: '+91 89210 09325',
  email: 'vidhyatherapist.1@gmail.com',
  seo: {
    businessName: 'Unfolding Within by Vidhya K',
    fullName: 'Vidhya K',
    jobTitle: 'Consultant Psychologist & Therapist',
    qualification: 'MSc Applied Psychology',
    region: 'Kerala',
    countryCode: 'IN',
    languages: ['English', 'Malayalam'],
    profiles: [],
  },
  analytics: {
    // Paste the GA4 Measurement ID (G-…) in /admin; empty keeps analytics and the cookie banner off.
    googleAnalyticsId: null,
    bannerText:
      'This site uses cookies from an external analytics service to understand how many people visit and which pages are helpful. Nothing you type in the appointment form is ever shared.',
    acceptLabel: 'Accept',
    declineLabel: 'Decline',
    settingsLabel: 'Cookie settings',
  },
  createdAt: '2026-12-09T00:00:00.000Z',
  updatedAt: '2026-12-09T00:00:00.000Z',
}
