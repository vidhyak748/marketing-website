import { sectionHeading } from '@/fields/sectionHeading'

/**
 * The form builds a wa.me link client-side; nothing is posted to a server.
 * Available hours come from the page's `sessionTimings` block(s) and the WhatsApp number from the
 * `siteSettings` global, so neither is stored here.
 */
export const AppointmentRequest = {
  slug: 'appointmentRequest',
  interfaceName: 'AppointmentRequestBlock',
  labels: { singular: 'Appointment Request', plural: 'Appointment Request' },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      defaultValue: 'appointment',
      admin: { description: 'In-page link target (the header CTA links to "#appointment"). Lowercase, no spaces.' },
    },
    sectionHeading,
    {
      name: 'labels',
      type: 'group',
      admin: { description: 'Form labels and button text.' },
      fields: [
        { name: 'dayLegend', type: 'text', required: true },
        { name: 'timeLegend', type: 'text', required: true },
        { name: 'timeHint', type: 'text', required: true, admin: { description: 'Shown until a day is chosen.' } },
        { name: 'aboutLegend', type: 'text', required: true },
        { name: 'nameLabel', type: 'text', required: true },
        { name: 'namePlaceholder', type: 'text', required: true },
        { name: 'sessionForLabel', type: 'text', required: true },
        { name: 'concernLabel', type: 'text', required: true },
        { name: 'languageLabel', type: 'text', required: true },
        { name: 'sendButton', type: 'text', required: true },
        { name: 'copyButton', type: 'text', required: true },
        { name: 'copiedButton', type: 'text', required: true, admin: { description: 'Shown on the copy button for ~2 seconds after copying.' } },
        { name: 'helperText', type: 'text', required: true, admin: { description: 'Reassurance line under the buttons.' } },
      ],
    },
    {
      name: 'messages',
      type: 'group',
      admin: { description: 'Validation and status messages.' },
      fields: [
        { name: 'dayRequired', type: 'text', required: true },
        { name: 'timeRequired', type: 'text', required: true },
        { name: 'nameRequired', type: 'text', required: true },
        { name: 'nameTooShort', type: 'text', required: true },
        { name: 'nameTooLong', type: 'text', required: true },
        {
          name: 'whatsappMissing',
          type: 'text',
          required: true,
          admin: { description: 'Shown when Send is pressed while the site settings have no WhatsApp number.' },
        },
        { name: 'copyFailed', type: 'text', required: true, admin: { description: 'Shown when the browser blocks copying.' } },
      ],
    },
    {
      name: 'sessionForOptions',
      type: 'array',
      minRows: 1,
      admin: { initCollapsed: true, description: 'Choices for "Session is for". The first one is the default.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true, admin: { description: 'Stable id, lowercase, no spaces.' } },
      ],
    },
    {
      name: 'concernOptions',
      type: 'text',
      hasMany: true,
      required: true,
      admin: { description: 'Choices for "Main concern". The first one is the default.' },
    },
    {
      name: 'languageOptions',
      type: 'text',
      hasMany: true,
      required: true,
      admin: { description: 'Choices for "Preferred language". The first one is the default.' },
    },
    {
      name: 'messageTemplate',
      type: 'textarea',
      required: true,
      admin: {
        description:
          'The WhatsApp message. Placeholders: {practitioner} {name} {day} {time} {for} {concern} {language}.',
      },
    },
  ],
}
