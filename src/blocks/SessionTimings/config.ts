import { sectionHeading } from '@/fields/sectionHeading'
import { toneOptions } from '@/fields/tone'
import { dayOptions } from '@/lib/schedule'

export const SessionTimings = {
  slug: 'sessionTimings',
  interfaceName: 'SessionTimingsBlock',
  labels: { singular: 'Session Timings', plural: 'Session Timings' },
  fields: [
    {
      name: 'anchor',
      type: 'text',
      defaultValue: 'sessions',
      admin: { description: 'In-page link target (the header nav links to "#sessions"). Lowercase, no spaces.' },
    },
    sectionHeading,
    {
      name: 'schedules',
      type: 'array',
      minRows: 1,
      admin: {
        initCollapsed: true,
        description:
          'The time range, day dots, session counts and the hours offered in the appointment form are all derived from these rows. A day listed in several rows gets the combined hours.',
      },
      fields: [
        { name: 'label', type: 'text', required: true, admin: { description: 'Card title, e.g. "Weekdays".' } },
        {
          name: 'days',
          type: 'select',
          hasMany: true,
          required: true,
          options: dayOptions.map(({ label, value }) => ({ label, value })),
        },
        {
          type: 'row',
          fields: [
            {
              name: 'startHour',
              type: 'number',
              required: true,
              min: 0,
              max: 23.5,
              admin: { width: '33%', description: '24-hour clock, e.g. 19 for 7:00 PM.' },
            },
            {
              name: 'endHour',
              type: 'number',
              required: true,
              min: 0.5,
              max: 24,
              admin: { width: '33%', description: '24-hour clock. The last session ends at this time.' },
            },
            {
              name: 'slotMinutes',
              type: 'number',
              required: true,
              defaultValue: 60,
              min: 15,
              admin: { width: '33%', description: 'Length of one session in minutes.' },
            },
          ],
        },
        {
          name: 'note',
          type: 'text',
          admin: {
            description:
              'Optional. Replaces the automatic line (e.g. "Monday to Friday · 3 sessions each evening"). Leave empty to keep it automatic.',
          },
        },
        { name: 'tone', type: 'select', required: true, defaultValue: 'blush', options: toneOptions },
      ],
    },
  ],
}
