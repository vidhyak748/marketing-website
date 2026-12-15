import type { Block, SelectFieldSingleValidation } from 'payload'
import { validations } from 'payload'

import { anchorField } from '@/fields/anchor'
import { sectionHeading } from '@/fields/sectionHeading'
import { rowLabelComponents } from '@/fields/rowLabel'
import { toneField } from '@/fields/tone'
import { dayOptions, endTimeOptions, parseTime, slotMinuteOptions, startTimeOptions } from '@/lib/schedule'

/** The end must be a valid option, later than the start, and leave room for at least one session. */
const validateEndTime: SelectFieldSingleValidation = (value, args) => {
  const base = validations.select(value, args)
  if (base !== true) return base
  const { startTime, slotMinutes } = (args.siblingData ?? {}) as { startTime?: string; slotMinutes?: string }
  if (!startTime || typeof value !== 'string') return true
  const start = parseTime(startTime)
  const end = parseTime(value)
  if (end <= start) return 'The end time must be later than the start time.'
  if (slotMinutes && end - start < Number(slotMinutes)) {
    return 'The time between start and end is shorter than one session.'
  }
  return true
}

export const SessionTimings: Block = {
  slug: 'sessionTimings',
  interfaceName: 'SessionTimingsBlock',
  labels: { singular: 'Session Timings', plural: 'Session Timings' },
  fields: [
    anchorField('sessions', 'the menu links to "#sessions"'),
    sectionHeading,
    {
      name: 'schedules',
      label: 'Timings',
      type: 'array',
      minRows: 1,
      required: true,
      admin: {
        initCollapsed: true,
        components: rowLabelComponents,
        description:
          'The time range, day dots, session counts and the hours offered in the appointment form are all derived from these rows. A day listed in several rows gets the combined hours.',
      },
      fields: [
        { name: 'label', type: 'text', label: 'Card title', required: true, admin: { description: 'e.g. "Weekdays".' } },
        {
          name: 'days',
          label: 'Days',
          type: 'select',
          hasMany: true,
          required: true,
          options: dayOptions.map(({ label, value }) => ({ label, value })),
        },
        {
          type: 'row',
          fields: [
            {
              name: 'startTime',
              type: 'select',
              label: 'Start time',
              required: true,
              defaultValue: '11:00',
              options: startTimeOptions,
              admin: { width: '33%', description: 'When the first session starts.' },
            },
            {
              name: 'endTime',
              type: 'select',
              label: 'End time',
              required: true,
              defaultValue: '19:00',
              options: endTimeOptions,
              admin: { width: '33%', description: 'When the last session ends.' },
              validate: validateEndTime,
            },
            {
              name: 'slotMinutes',
              type: 'select',
              label: 'Session length',
              required: true,
              defaultValue: '60',
              options: slotMinuteOptions,
              admin: { width: '33%', description: 'How long one session lasts.' },
            },
          ],
        },
        {
          name: 'note',
          type: 'text',
          label: 'Custom summary line',
          admin: {
            description:
              'Optional. Replaces the automatic line (e.g. "Monday to Friday · 3 sessions each evening"). Leave empty to keep it automatic.',
          },
        },
        toneField('blush'),
      ],
    },
  ],
}
