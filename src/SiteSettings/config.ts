import type { GlobalConfig } from 'payload'

import { rowLabelComponents } from '@/fields/rowLabel'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'
import { GOOGLE_TAG_ID_PATTERN } from '@/lib/analytics'

/** `siteSettings` global: contact details (phone, email) used across the site, and the SEO & Google details read by search engines. */
export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  access: { read: () => true },
  admin: { group: 'Site settings' },
  hooks: { afterChange: [revalidateGlobal('siteSettings')] },
  fields: [
    {
      name: 'practitionerName',
      type: 'text',
      label: 'First name for messages',
      required: true,
      defaultValue: 'Vidhya',
      admin: { description: 'First name used in the appointment request message.' },
    },
    {
      name: 'whatsappNumber',
      type: 'text',
      label: 'WhatsApp number',
      admin: {
        description:
          'International format, digits only, no "+" (e.g. 919800000000). Leave empty to switch WhatsApp booking off: visitors can still copy their request.',
      },
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone number',
      admin: {
        description:
          'Shown as written and dialled with spaces removed, so include the country code (e.g. "+91 89210 09325"). Used by the Contact section.',
      },
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email address',
      admin: { description: 'Used by the Contact section (write / copy actions).' },
    },
    {
      // Read by the structured data (JSON-LD) on the home page and the Search Console tag in the site head.
      name: 'seo',
      type: 'group',
      label: 'SEO & Google',
      admin: {
        description:
          'How Google describes the practice. None of this is shown on the page; it is read by search engines. Keep the name, phone and email identical wherever the practice is listed online.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'businessName',
              type: 'text',
              label: 'Practice name',
              defaultValue: 'Unfolding Within by Vidhya K',
              admin: { description: 'Exactly as the practice is named on directories and social profiles.' },
            },
            {
              name: 'fullName',
              type: 'text',
              label: 'Your full name',
              defaultValue: 'Vidhya K',
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'jobTitle',
              type: 'text',
              label: 'Job title',
              defaultValue: 'Consultant Psychologist & Therapist',
            },
            {
              name: 'qualification',
              type: 'text',
              label: 'Qualification',
              defaultValue: 'MSc Applied Psychology',
              admin: { description: 'Your degree, e.g. "MSc Applied Psychology".' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'region',
              type: 'text',
              label: 'State or region',
              defaultValue: 'Kerala',
              admin: { description: 'Where the practice is based. No street address is published.' },
            },
            {
              name: 'countryCode',
              type: 'text',
              label: 'Country code',
              defaultValue: 'IN',
              maxLength: 2,
              admin: { description: 'Two-letter code, e.g. "IN" for India.' },
            },
          ],
        },
        {
          name: 'languages',
          type: 'text',
          hasMany: true,
          label: 'Languages sessions are offered in',
          defaultValue: ['English', 'Malayalam'],
        },
        {
          name: 'profiles',
          type: 'array',
          label: 'Profiles on other sites',
          labels: { singular: 'Profile', plural: 'Profiles' },
          admin: {
            initCollapsed: true,
            components: rowLabelComponents,
            description:
              'Links to your profiles elsewhere, e.g. Instagram, LinkedIn, Practo, Justdial or a Google Business Profile. They tell Google these profiles are the same practice as this website.',
          },
          fields: [
            { name: 'label', type: 'text', label: 'Site', required: true, admin: { description: 'e.g. "Instagram".' } },
            { name: 'url', type: 'text', label: 'Profile address', required: true, admin: { description: 'The full link, starting with https://' } },
          ],
        },
        {
          name: 'googleVerification',
          type: 'text',
          label: 'Google Search Console code',
          admin: {
            description:
              'In Search Console choose "HTML tag" verification and paste only the content value, e.g. "abc123…" from <meta name="google-site-verification" content="abc123…">.',
          },
        },
      ],
    },
    {
      // Read by the analytics loader and the cookie banner in the site layout (src/components/analytics).
      name: 'analytics',
      type: 'group',
      label: 'Analytics & cookie banner',
      admin: {
        description:
          'Google Analytics only measures visits fully after a visitor accepts the cookie banner; until then it sends anonymous, cookie-free signals. Leave the ID empty to switch analytics and the cookie banner off.',
      },
      fields: [
        {
          name: 'googleAnalyticsId',
          type: 'text',
          label: 'Google Tag Manager or Analytics ID',
          validate: (value: unknown) =>
            !value || (typeof value === 'string' && GOOGLE_TAG_ID_PATTERN.test(value.trim()))
              ? true
              : 'Use a Tag Manager container ID (e.g. "GTM-AB12CD3") or a Google Analytics Measurement ID (e.g. "G-AB12CD34EF").',
          admin: {
            description:
              'A Tag Manager container ID ("GTM-…"), or a Google Analytics Measurement ID ("G-…") to load Analytics directly. Use one, not both.',
          },
        },
        {
          name: 'bannerText',
          type: 'textarea',
          label: 'Cookie banner message',
          required: true,
          defaultValue:
            'This site uses cookies from an external analytics service to understand how many people visit and which pages are helpful. Nothing you type in the appointment form is ever shared.',
        },
        {
          type: 'row',
          fields: [
            { name: 'acceptLabel', type: 'text', label: 'Accept button', required: true, defaultValue: 'Accept' },
            { name: 'declineLabel', type: 'text', label: 'Decline button', required: true, defaultValue: 'Decline' },
            {
              name: 'settingsLabel',
              type: 'text',
              label: 'Footer link',
              required: true,
              defaultValue: 'Cookie settings',
              admin: { description: 'Link in the footer that reopens the banner so visitors can change their choice.' },
            },
          ],
        },
      ],
    },
  ],
}
