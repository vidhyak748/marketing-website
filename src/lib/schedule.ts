import type { SessionTimingsBlock } from '@/payload-types'

export type Schedule = SessionTimingsBlock['schedules'][number]

/** Value of the `days` select ('mon' ... 'sun'). */
export type DayValue = Schedule['days'][number]

/** Serialisable time option handed to the appointment form. */
export type Slot = { value: string; label: string }

/** Monday-first, matching the day dots and day pills. `short` is the single letter shown in the dots. */
export const dayOptions: { value: DayValue; label: string; short: string }[] = [
  { value: 'mon', label: 'Monday', short: 'M' },
  { value: 'tue', label: 'Tuesday', short: 'T' },
  { value: 'wed', label: 'Wednesday', short: 'W' },
  { value: 'thu', label: 'Thursday', short: 'T' },
  { value: 'fri', label: 'Friday', short: 'F' },
  { value: 'sat', label: 'Saturday', short: 'S' },
  { value: 'sun', label: 'Sunday', short: 'S' },
]

const pad = (n: number) => String(n).padStart(2, '0')

/** Minutes since midnight -> "7:00 PM". */
export function formatMinutes(total: number): string {
  const h24 = Math.floor(total / 60) % 24
  const m = Math.round(total % 60)
  return `${h24 % 12 || 12}:${pad(m)} ${h24 < 12 ? 'AM' : 'PM'}`
}

/** "19:00" -> 1140 minutes since midnight ("24:00" -> 1440). Unparseable values give `NaN`. */
export function parseTime(time: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time)
  return match ? Number(match[1]) * 60 + Number(match[2]) : Number.NaN
}

/** Minutes since midnight -> "19:00" (the stored value of the time selects). */
function toTimeValue(total: number): string {
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

/** Half-hour steps from `from` to `to` (inclusive), as select options: label "7:00 PM", value "19:00". */
function halfHourOptions(from: number, to: number): { label: string; value: string }[] {
  const options: { label: string; value: string }[] = []
  for (let t = from; t <= to; t += 30) {
    options.push({ label: t === 24 * 60 ? '12:00 AM (midnight)' : formatMinutes(t), value: toTimeValue(t) })
  }
  return options
}

/** Options of the schedule `startTime` select: 6:00 AM to 11:30 PM. */
export const startTimeOptions = halfHourOptions(6 * 60, 23 * 60 + 30)

/** Options of the schedule `endTime` select: 6:30 AM to midnight. */
export const endTimeOptions = halfHourOptions(6 * 60 + 30, 24 * 60)

/** Options of the schedule `slotMinutes` select (stored as the strings "30", "45", "60", "90"). */
export const slotMinuteOptions = [
  { label: '30 minutes', value: '30' },
  { label: '45 minutes', value: '45' },
  { label: '1 hour', value: '60' },
  { label: '1 hour 30 minutes', value: '90' },
]

/** Start times of every full slot that fits between `startTime` and `endTime`. */
export function getSlots(schedule: Pick<Schedule, 'startTime' | 'endTime' | 'slotMinutes'>): Slot[] {
  const start = parseTime(schedule.startTime)
  const end = parseTime(schedule.endTime)
  const minutes = Number(schedule.slotMinutes)
  const step = minutes > 0 ? minutes : 60
  const slots: Slot[] = []
  for (let t = start; t + step <= end; t += step) {
    slots.push({ value: toTimeValue(t), label: formatMinutes(t) })
  }
  return slots
}

/** "7:00 PM – 10:00 PM" */
export function timeRange(schedule: Pick<Schedule, 'startTime' | 'endTime'>): string {
  return `${formatMinutes(parseTime(schedule.startTime))} – ${formatMinutes(parseTime(schedule.endTime))}`
}

/** "Monday to Friday", "Saturday and Sunday", "Every day", or a comma list for gaps. */
export function daysLabel(days: DayValue[]): string {
  const order = dayOptions.map((d) => d.value)
  const indexes = [...new Set(days.map((d) => order.indexOf(d)))].filter((i) => i >= 0).sort((a, b) => a - b)
  const names = indexes.map((i) => dayOptions[i].label)
  if (names.length === 0) return ''
  if (names.length === 7) return 'Every day'
  if (names.length === 1) return names[0]
  const consecutive = indexes.every((v, i) => i === 0 || v === indexes[i - 1] + 1)
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  if (consecutive) return `${names[0]} to ${names[names.length - 1]}`
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

/** "3 sessions each evening" (evening when the schedule starts at 5 PM or later, otherwise "day"). */
export function sessionsLine(schedule: Schedule): string {
  const count = getSlots(schedule).length
  const unit = parseTime(schedule.startTime) >= 17 * 60 ? 'evening' : 'day'
  return `${count} ${count === 1 ? 'session' : 'sessions'} each ${unit}`
}

/** The secondary line of a timing card: `note` when an editor set one, otherwise derived. */
export function scheduleSummary(schedule: Schedule): string {
  return schedule.note || `${daysLabel(schedule.days)} · ${sessionsLine(schedule)}`
}

/** Available start times per weekday: the union of every schedule that includes the day, sorted. */
export function slotsByDay(schedules: Schedule[]): Record<DayValue, Slot[]> {
  const result = Object.fromEntries(dayOptions.map((d) => [d.value, [] as Slot[]])) as Record<DayValue, Slot[]>
  for (const schedule of schedules) {
    const slots = getSlots(schedule)
    for (const day of schedule.days) {
      for (const slot of slots) {
        if (!result[day].some((s) => s.value === slot.value)) result[day].push(slot)
      }
    }
  }
  for (const day of dayOptions) result[day.value].sort((a, b) => a.value.localeCompare(b.value))
  return result
}
