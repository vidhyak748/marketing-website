import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

import { getGlobal } from '@/utilities/getGlobal'
import { getPage } from '@/utilities/getPage'

/*
 * Source of the link-preview card (WhatsApp, iMessage, LinkedIn, X, Slack…), built from the same content
 * as the site. It is NOT a route: next/og can only output PNG, and this artwork makes a ~650 KB PNG, too big
 * for WhatsApp previews. The site serves the 1200x630 JPEG in `src/app/(frontend)/opengraph-image.jpg` (~90 KB) instead.
 *
 * To regenerate after the name/phone/credentials change: copy this file to `src/app/(frontend)/opengraph-image.tsx`,
 * open http://localhost:3000/opengraph-image, save it, convert with
 *   magick card.png -background '#FAF9ED' -flatten -quality 86 -strip 'src/app/(frontend)/opengraph-image.jpg'
 * and delete the copied .tsx again.
 */

export const alt = 'Unfolding Within by Vidhya K, Consultant Psychologist & Therapist: contact and session details'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Theme colours (hex equivalents of the globals.css pistachio & ivory tokens; Satori has no CSS variables).
const color = {
  cream: '#FAF9ED', // ivory section band
  blush: '#E5F2E0', // pistachio mist
  coral: '#CCE4C2', // soft pistachio
  terracotta: '#3F6A41', // deep pistachio
  foreground: '#18271C', // deep green ink
  primary: '#1C3723', // forest (pill buttons)
  muted: '#445946',
}

const asset = (file: string) => readFile(join(process.cwd(), 'src/app/(frontend)/_og', file))

export default async function Image() {
  const [jakarta700, jakarta500, serifItalic, flower, mark, header, settings, page] = await Promise.all([
    asset('plus-jakarta-sans-latin-700-normal.woff'),
    asset('plus-jakarta-sans-latin-500-normal.woff'),
    asset('instrument-serif-latin-400-italic.woff'),
    asset('flower-tonal.png'),
    asset('brand-mark.png'),
    getGlobal('header'),
    getGlobal('siteSettings'),
    getPage('home'),
  ])

  // Badge is "Name · Degree · Role" — reuse its parts instead of repeating the copy here.
  const [name, degree, role] = (page?.hero.badge ?? '').split(' · ')
  const heading = page?.hero.heading
  const tagline = heading ? [heading.before, heading.emphasis, heading.after].filter(Boolean).join(' ') : ''
  const flowerSrc = `data:image/png;base64,${flower.toString('base64')}`
  const markSrc = `data:image/png;base64,${mark.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: `linear-gradient(135deg, ${color.cream} 0%, ${color.cream} 55%, ${color.blush} 100%)`,
          fontFamily: 'Jakarta',
          color: color.foreground,
        }}
      >
        {/* Abstract pleated-paper flower, bleeding off the right edge */}
        <img
          src={flowerSrc}
          alt=""
          width={560}
          height={560}
          style={{ position: 'absolute', right: -90, top: 35, transform: 'rotate(-8deg)' }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '60px 68px 64px',
            width: 800,
            height: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Brand: logo mark + name, as in the site header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <img src={markSrc} alt="" width={54} height={54} />
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1 }}>{header.brand}</div>
            </div>
            {name ? (
              <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1, marginTop: 28 }}>{name}</div>
            ) : null}
            {role ? (
              <div style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 34, color: color.terracotta, lineHeight: 1, marginTop: 12 }}>
                {role}
              </div>
            ) : null}
            {tagline ? (
              <div style={{ display: 'flex', fontFamily: 'Serif', fontStyle: 'italic', fontSize: 34, lineHeight: 1.18, marginTop: 20, color: color.muted, maxWidth: 600 }}>
                {tagline}
              </div>
            ) : null}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div style={{ display: 'flex', gap: 10, fontSize: 20, fontWeight: 500 }}>
              {[degree, 'Malayalam & English', '7 days a week'].filter(Boolean).map((chip) => (
                <div
                  key={chip}
                  style={{
                    display: 'flex',
                    padding: '9px 18px',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.7)',
                    border: `1.5px solid ${color.coral}`,
                    color: color.muted,
                  }}
                >
                  {chip}
                </div>
              ))}
            </div>

            {settings.phone ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '16px 30px',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    borderRadius: 999,
                    background: color.primary,
                    color: color.cream,
                    fontSize: 34,
                    fontWeight: 700,
                    letterSpacing: -0.5,
                  }}
                >
                  {settings.phone}
                </div>
                <div style={{ fontSize: 22, fontWeight: 500, color: color.muted, whiteSpace: 'nowrap' }}>
                  {settings.whatsappNumber ? 'Call or WhatsApp to book' : 'Call to book'}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Jakarta', data: jakarta700, weight: 700, style: 'normal' },
        { name: 'Jakarta', data: jakarta500, weight: 500, style: 'normal' },
        { name: 'Serif', data: serifItalic, weight: 400, style: 'italic' },
      ],
    },
  )
}
