import { sectionHeading } from '@/fields/sectionHeading'
import { toneOptions } from '@/fields/tone'

export const AboutMe = {
  slug: 'aboutMe',
  interfaceName: 'AboutMeBlock',
  labels: { singular: 'About Me', plural: 'About Me' },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      defaultValue: 'about',
      admin: { description: 'In-page link target (the header nav links to "#about"). Lowercase, no spaces.' },
    },
    sectionHeading,
    {
      name: 'paragraphs',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [{ name: 'text', type: 'textarea', required: true }],
    },
    {
      name: 'values',
      type: 'array',
      maxRows: 6,
      admin: { initCollapsed: true, description: 'Short pills shown under the paragraphs.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'tone', type: 'select', required: true, defaultValue: 'blush', options: toneOptions },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Portrait photo (4:5 works best). Optional; a placeholder is shown until one is added.' },
    },
    {
      name: 'highlight',
      type: 'group',
      admin: { description: 'Small card overlapping the photo (e.g. qualification).' },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'text', type: 'text' },
      ],
    },
  ],
}
