import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

import { getGlobal } from '@/utilities/getGlobal'
import { getPage } from '@/utilities/getPage'

/*
 * Source of the link-preview card (WhatsApp, iMessage, LinkedIn, X, Slack…), built from the same content
 * as the site. It is NOT a route: next/og can only output PNG, and this artwork makes a ~650 KB PNG, too big
 * for WhatsApp previews. The site serves the 1200x630 JPEG in `src/app/opengraph-image.jpg` (~90 KB) instead.
 *
 * To regenerate after the name/phone/credentials change: copy this file to `src/app/opengraph-image.tsx`,
 * open http://localhost:3000/opengraph-image, save it, convert with
 *   magick card.png -background '#FFF6F2' -flatten -quality 86 -strip src/app/opengraph-image.jpg
 * and delete the copied .tsx again.
 */

export const alt = 'Vidhya K, Consultant Psychologist & Therapist: contact and session details'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Theme colours (hex equivalents of the globals.css tokens; Satori has no CSS variables).
const color = {
  cream: '#FFF6F2',
  blush: '#FDE4DC',
  coral: '#FDC8B8',
  terracotta: '#C25B42',
  foreground: '#2B1D19',
  muted: '#6E534B',
}

const asset = (file: string) => readFile(join(process.cwd(), 'src/app/_og', file))

export default async function Image() {
  const [jakarta700, jakarta500, serifItalic, flower, header, settings, page] = await Promise.all([
    asset('plus-jakarta-sans-latin-700-normal.woff'),
    asset('plus-jakarta-sans-latin-500-normal.woff'),
    asset('instrument-serif-latin-400-italic.woff'),
    asset('flower.png'),
    getGlobal('header'),
    getGlobal('siteSettings'),
    getPage('home'),
  ])

  // Badge is "Name · Degree · Role" — reuse its parts instead of repeating the copy here.
  const [, degree, role] = (page?.hero.badge ?? '').split(' · ')
  const heading = page?.hero.heading
  const flowerSrc = `data:image/png;base64,${flower.toString('base64')}`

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
            {role ? (
              <div style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 36, color: color.terracotta, lineHeight: 1 }}>{role}</div>
            ) : null}
            <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1, marginTop: 14 }}>
              {header.brand}
            </div>
            {heading ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  fontFamily: 'Serif',
                  fontStyle: 'italic',
                  fontSize: 40,
                  lineHeight: 1.15,
                  marginTop: 18,
                }}
              >
                <span>{[heading.before, heading.emphasis].filter(Boolean).join(' ')}</span>
                {heading.after ? <span>{heading.after}</span> : null}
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
                    background: 'rgba(255,255,255,0.75)',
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
                    background: color.foreground,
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
