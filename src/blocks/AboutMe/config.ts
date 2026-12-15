import type { Block } from 'payload'

import { anchorField } from '@/fields/anchor'
import { rowLabelComponents } from '@/fields/rowLabel'
import { sectionHeading } from '@/fields/sectionHeading'
import { toneField } from '@/fields/tone'

export const AboutMe: Block = {
  slug: 'aboutMe',
  interfaceName: 'AboutMeBlock',
  labels: { singular: 'About Me', plural: 'About Me' },
  fields: [
    anchorField('about', 'the menu links to "#about"'),
    sectionHeading,
    {
      name: 'paragraphs',
      type: 'array',
      label: 'Paragraphs',
      admin: { initCollapsed: true, components: rowLabelComponents },
      fields: [{ name: 'text', type: 'textarea', label: 'Paragraph', required: true }],
    },
    {
      name: 'values',
      type: 'array',
      label: 'Value pills',
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: rowLabelComponents,
        description: 'Short words shown as coloured pills under the paragraphs, e.g. "Safe".',
      },
      fields: [{ name: 'label', type: 'text', label: 'Word', required: true }, toneField('blush')],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Photo',
      admin: { description: 'Portrait photo (4:5 works best). Optional; a placeholder is shown until one is added.' },
    },
    {
      name: 'highlight',
      type: 'group',
      label: 'Photo caption',
      admin: { description: 'Caption over the bottom of the photo (name and role).' },
      fields: [
        { name: 'title', type: 'text', label: 'Name' },
        { name: 'text', type: 'text', label: 'Role or credentials' },
      ],
    },
  ],
}
