/**
 * The prototype runs on a fixed clock so the sample data reads the same every
 * time: it starts at Dec 5, 2026, 08:30 local time and advances in real time.
 */
const START = new Date(2026, 11, 5, 8, 30)
const loadedAt = Date.now()

export function now(): Date {
  return new Date(START.getTime() + (Date.now() - loadedAt))
}

/** A local date `daysAgo` days before the start date, at hh:mm. */
export function at(daysAgo: number, hours: number, minutes = 0): Date {
  return new Date(2026, 11, 5 - daysAgo, hours, minutes)
}
