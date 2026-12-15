import type { Block } from 'payload'

import { anchorField } from '@/fields/anchor'
import { rowLabelComponents } from '@/fields/rowLabel'
import { sectionHeading } from '@/fields/sectionHeading'

/**
 * The form builds a wa.me link client-side; nothing is posted to a server.
 * Available hours come from the page's `sessionTimings` block(s), the "Main concern" choices from the
 * page's `areasOfSupport` block(s) and the WhatsApp number from the `siteSettings` global, so none of
 * them is stored here. Every wording field has a default equal to the live copy, so a new block is pre-filled.
 */
export const AppointmentRequest: Block = {
  slug: 'appointmentRequest',
  interfaceName: 'AppointmentRequestBlock',
  labels: { singular: 'Appointment Request', plural: 'Appointment Request' },
  fields: [
    anchorField('appointment', 'the header button links to "#appointment"'),
    sectionHeading,
    {
      name: 'sessionForOptions',
      type: 'array',
      label: '"Session is for" choices',
      minRows: 1,
      required: true,
      defaultValue: [
        { label: 'Myself', value: 'myself' },
        { label: 'My teenager', value: 'teenager' },
        { label: 'Someone else', value: 'someone-else' },
      ],
      admin: {
        initCollapsed: true,
        components: rowLabelComponents,
        description: 'Choices for "Session is for". The first one is the default.',
      },
      fields: [
        { name: 'label', type: 'text', label: 'Choice', required: true },
        { name: 'value', type: 'text', label: 'Internal id', required: true, admin: { description: 'Stable id, lowercase, no spaces.' } },
      ],
    },
    {
      name: 'extraConcernOptions',
      type: 'text',
      hasMany: true,
      label: 'Extra "Main concern" choices',
      defaultValue: ['Not sure yet'],
      admin: {
        description:
          'Shown first in the "Main concern" list, before the Areas of Support titles. The Areas of Support titles are added automatically, so do not repeat them here. The first choice is the default.',
      },
    },
    {
      name: 'languageOptions',
      type: 'text',
      hasMany: true,
      label: '"Preferred language" choices',
      required: true,
      defaultValue: ['English', 'Malayalam'],
      admin: { description: 'Choices for "Preferred language". The first one is the default.' },
    },
    {
      name: 'messageTemplate',
      type: 'textarea',
      label: 'WhatsApp message',
      required: true,
      defaultValue:
        'Hello {practitioner}, I would like to request a session.\n\nName: {name}\nDay: {day}\nTime: {time}\nSession is for: {for}\nMain concern: {concern}\nPreferred language: {language}\n\nPlease let me know if this slot is available. Thank you!',
      admin: {
        description:
          'The message that opens in WhatsApp. Keep the placeholders in curly brackets: {practitioner} {name} {day} {time} {for} {concern} {language}.',
      },
    },
    {
      type: 'collapsible',
      label: 'Form wording (advanced)',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'labels',
          type: 'group',
          label: 'Form labels and button text',
          admin: { description: 'New sections come pre-filled; you rarely need to change these.' },
          fields: [
            { name: 'dayLegend', type: 'text', label: 'Day heading', required: true, defaultValue: 'Choose a day' },
            { name: 'timeLegend', type: 'text', label: 'Time heading', required: true, defaultValue: 'Choose a time' },
            {
              name: 'timeHint',
              type: 'text',
              label: 'Time hint',
              required: true,
              defaultValue: 'Pick a day first to see the available hours.',
              admin: { description: 'Shown until a day is chosen.' },
            },
            { name: 'aboutLegend', type: 'text', label: 'About-you heading', required: true, defaultValue: 'Tell Vidhya a little about you' },
            { name: 'nameLabel', type: 'text', label: 'Name label', required: true, defaultValue: 'Your name' },
            { name: 'namePlaceholder', type: 'text', label: 'Name placeholder', required: true, defaultValue: 'Enter your name' },
            { name: 'sessionForLabel', type: 'text', label: '"Session is for" label', required: true, defaultValue: 'Session is for' },
            { name: 'concernLabel', type: 'text', label: '"Main concern" label', required: true, defaultValue: 'Main concern' },
            { name: 'languageLabel', type: 'text', label: '"Preferred language" label', required: true, defaultValue: 'Preferred language' },
            { name: 'sendButton', type: 'text', label: 'Send button', required: true, defaultValue: 'Send request on WhatsApp' },
            { name: 'copyButton', type: 'text', label: 'Copy button', required: true, defaultValue: 'Copy request' },
            {
              name: 'copiedButton',
              type: 'text',
              label: 'Copy button after copying',
              required: true,
              defaultValue: 'Copied',
              admin: { description: 'Shown on the copy button for about 2 seconds after copying.' },
            },
            {
              name: 'helperText',
              type: 'text',
              label: 'Reassurance line',
              required: true,
              defaultValue: 'Opens WhatsApp with your message ready. Nothing is sent until you press send there.',
              admin: { description: 'Small line under the buttons.' },
            },
          ],
        },
        {
          name: 'messages',
          type: 'group',
          label: 'Warning and status messages',
          admin: { description: 'Shown when something is missing or goes wrong.' },
          fields: [
            { name: 'dayRequired', type: 'text', label: 'No day chosen', required: true, defaultValue: 'Please choose a day.' },
            { name: 'timeRequired', type: 'text', label: 'No time chosen', required: true, defaultValue: 'Please choose a time.' },
            { name: 'nameRequired', type: 'text', label: 'No name entered', required: true, defaultValue: 'Please enter your name.' },
            {
              name: 'nameTooShort',
              type: 'text',
              label: 'Name too short',
              required: true,
              defaultValue: 'Name should be at least 2 characters.',
            },
            {
              name: 'nameTooLong',
              type: 'text',
              label: 'Name too long',
              required: true,
              defaultValue: 'Name should be 60 characters or fewer.',
            },
            {
              name: 'whatsappMissing',
              type: 'text',
              label: 'WhatsApp not set up',
              required: true,
              defaultValue: "WhatsApp booking isn't set up yet. Please use Copy request and send it to us directly.",
              admin: { description: 'Shown when Send is pressed while the site settings have no WhatsApp number.' },
            },
            {
              name: 'copyFailed',
              type: 'text',
              label: 'Copy did not work',
              required: true,
              defaultValue: "We couldn't copy automatically. Please select the text below and copy it yourself.",
              admin: { description: 'Shown when the browser blocks copying.' },
            },
          ],
        },
      ],
    },
  ],
}
