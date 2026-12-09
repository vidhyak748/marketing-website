import type { Config } from '@/payload-types'

export const header: Config['globals']['header'] = {
  id: 'header',
  brand: 'Aswathy Venu',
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
  id: 'footer',
  quote: 'You deserve a space to be heard, understood and supported.',
  crisisNote:
    'If you are in immediate danger or crisis, please contact your local emergency services or call Tele-MANAS on 14416. Counselling here is not an emergency service.',
  crisisPhone: '14416',
  copyright: '© {year} Aswathy Venu · MSc Clinical Psychology · Consultant Psychologist',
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
  id: 'siteSettings',
  practitionerName: 'Aswathy',
  // Intentionally empty until the real number is supplied (international format, digits only).
  // While empty, "Send request on WhatsApp" explains that booking is not set up and "Copy request" still works.
  whatsappNumber: '',
  // Display form; the tel: link and the copied text are derived by removing the spaces.
  phone: '+91 82472 21236',
  email: 'aswathyvenu184@gmail.com',
  createdAt: '2026-12-09T00:00:00.000Z',
  updatedAt: '2026-12-09T00:00:00.000Z',
}
