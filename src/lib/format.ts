import type { DecisionKind, Metric, Reading } from '../types/action'
import { now } from './now'

const UNITS_WITHOUT_SPACE = new Set(['°C', '%'])

/** "82.0°C", "7.6 mm/s" — every number carries its unit. */
export function formatValue(value: number, unit: string, decimals = 1): string {
  const n = value.toFixed(decimals)
  return UNITS_WITHOUT_SPACE.has(unit) ? `${n}${unit}` : `${n} ${unit}`
}

const dayFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })

/** "Dec 5" */
export function formatDay(date: Date): string {
  return dayFormat.format(date)
}

/** "Dec 5, 06:12" */
export function formatDateTime(date: Date): string {
  return `${dayFormat.format(date)}, ${timeFormat.format(date)}`
}

/** "3h ago", "45m ago", "2d ago", "Just now" */
export function formatRelative(date: Date, from: Date = now()): string {
  const minutes = Math.round((from.getTime() - date.getTime()) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

/** "Dec 5, 06:12 · 3h ago" */
export function formatWhen(date: Date): string {
  return `${formatDateTime(date)} · ${formatRelative(date)}`
}

export const LOW_CONFIDENCE = 60

export function isLowConfidence(confidence: number): boolean {
  return confidence < LOW_CONFIDENCE
}

/** "91% confidence" or "Low confidence (54%)" */
export function formatConfidence(confidence: number): string {
  return isLowConfidence(confidence) ? `Low confidence (${confidence}%)` : `${confidence}% confidence`
}

export const DECISION_LABEL: Record<DecisionKind, string> = {
  accept: 'Accept',
  reject: 'Reject',
  escalate: 'Escalate',
}

/** Past tense for the audit trail and announcements. */
export const DECISION_PAST: Record<DecisionKind | 'reopen', string> = {
  accept: 'Accepted',
  reject: 'Rejected',
  escalate: 'Escalated',
  reopen: 'Reopened',
}

export function isOutOfRange(metric: Metric, value: number): boolean {
  if (metric.threshold === undefined) return false
  return metric.direction === 'below' ? value < metric.threshold : value > metric.threshold
}

/** Readings where the value first moves past the threshold (one per excursion). */
export function thresholdCrossings(metric: Metric): Reading[] {
  return metric.readings.filter(
    (r, i) => isOutOfRange(metric, r.value) && (i === 0 || !isOutOfRange(metric, metric.readings[i - 1].value)),
  )
}

/**
 * Text summary of a trend, built from the data, e.g. "Oil temperature rose from
 * 77.8°C to 82.0°C over 14 days. It crossed the 81.0°C threshold on Dec 3."
 */
export function summarizeTrend(metric: Metric): string {
  const { readings, unit, decimals, name } = metric
  const first = readings[0]
  const last = readings[readings.length - 1]
  const v = (n: number) => formatValue(n, unit, decimals)
  const days = Math.round((last.takenAt.getTime() - first.takenAt.getTime()) / 86_400_000) + 1
  if (metric.threshold === undefined) {
    // "Open actions went from 5 to 8 over 30 days, ranging from 4 to 10 actions."
    const values = readings.map((r) => r.value)
    const n = (x: number) => x.toFixed(decimals)
    return `${name} went from ${n(first.value)} to ${n(last.value)} over ${days} days, ranging from ${n(Math.min(...values))} to ${v(Math.max(...values))}.`
  }
  const change = last.value - first.value
  const steady = Math.abs(change) < 10 ** -decimals * 5
  const parts = [
    steady
      ? `${name} held steady around ${v(last.value)} over ${days} days.`
      : `${name} ${change > 0 ? 'rose' : 'fell'} from ${v(first.value)} to ${v(last.value)} over ${days} days.`,
  ]

  const peak = readings.reduce((a, b) => {
    const further = metric.direction === 'below' ? b.value < a.value : b.value > a.value
    return further ? b : a
  })
  if (peak !== last && isOutOfRange(metric, peak.value)) {
    parts.push(
      `It ${metric.direction === 'below' ? 'dropped' : 'peaked'} at ${v(peak.value)} on ${formatDay(peak.takenAt)}.`,
    )
  }

  const crossings = thresholdCrossings(metric)
  const threshold = v(metric.threshold)
  if (crossings.length === 0) {
    parts.push(`It stayed within the ${threshold} threshold.`)
  } else if (crossings.length === 1) {
    parts.push(`It crossed the ${threshold} threshold on ${formatDay(crossings[0].takenAt)}.`)
  } else {
    parts.push(
      `It crossed the ${threshold} threshold ${crossings.length} times: ${crossings.map((c) => formatDay(c.takenAt)).join(', ')}.`,
    )
  }
  parts.push(
    isOutOfRange(metric, last.value)
      ? `The latest reading is ${metric.direction ?? 'above'} the threshold.`
      : 'The latest reading is within the threshold.',
  )
  return parts.join(' ')
}
