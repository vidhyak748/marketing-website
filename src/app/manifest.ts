import type { MetadataRoute } from 'next'

// Web app manifest: name, colours and home-screen icons (round logo + full-bleed maskable variant).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Vidhya K · Consultant Psychologist & Therapist',
    short_name: 'Unfolding Within',
    description:
      'Compassionate, personalised psychological support for individuals and adolescents, in Malayalam or English.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FEFEF8',
    theme_color: '#FEFEF8',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
