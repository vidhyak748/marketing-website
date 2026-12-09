import type { DayValue, SessionTimingsBlock } from '@/payload-types'

export type Schedule = SessionTimingsBlock['schedules'][number]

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

/** Start times of every full slot that fits between `startHour` and `endHour`. */
export function getSlots(schedule: Pick<Schedule, 'startHour' | 'endHour' | 'slotMinutes'>): Slot[] {
  const start = Math.round(schedule.startHour * 60)
  const end = Math.round(schedule.endHour * 60)
  const step = schedule.slotMinutes > 0 ? schedule.slotMinutes : 60
  const slots: Slot[] = []
  for (let t = start; t + step <= end; t += step) {
    slots.push({ value: `${pad(Math.floor(t / 60))}:${pad(t % 60)}`, label: formatMinutes(t) })
  }
  return slots
}

/** "7:00 PM – 10:00 PM" */
export function timeRange(schedule: Pick<Schedule, 'startHour' | 'endHour'>): string {
  return `${formatMinutes(Math.round(schedule.startHour * 60))} – ${formatMinutes(Math.round(schedule.endHour * 60))}`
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
  const unit = schedule.startHour >= 17 ? 'evening' : 'day'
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
