import type { Severity } from '../types/action'
import type { Risk } from '../types/risk'

interface SeverityStyle {
  label: string
  /** Lower sorts first. */
  rank: number
  /** Badge text + background classes. */
  badgeClass: string
  /** Icon color (always the text token: fills are under 3:1 on white). */
  iconClass: string
  /** CSS colors for chart markers: fill outlined with the text token. */
  markerFill: string
  markerStroke: string
}

/** Single source for how each severity looks. Severity tokens are used nowhere else. */
export const SEVERITY: Record<Severity, SeverityStyle> = {
  critical: {
    label: 'Critical',
    rank: 0,
    badgeClass: 'bg-sev-critical-bg text-sev-critical-text',
    iconClass: 'text-sev-critical-text',
    markerFill: 'var(--color-sev-critical-fill)',
    markerStroke: 'var(--color-sev-critical-text)',
  },
  high: {
    label: 'High',
    rank: 1,
    badgeClass: 'bg-sev-high-bg text-sev-high-text',
    iconClass: 'text-sev-high-text',
    markerFill: 'var(--color-sev-high-fill)',
    markerStroke: 'var(--color-sev-high-text)',
  },
  medium: {
    label: 'Medium',
    rank: 2,
    badgeClass: 'bg-sev-medium-bg text-sev-medium-text',
    iconClass: 'text-sev-medium-text',
    markerFill: 'var(--color-sev-medium-fill)',
    markerStroke: 'var(--color-sev-medium-text)',
  },
  low: {
    label: 'Low',
    rank: 3,
    badgeClass: 'bg-sev-low-bg text-sev-low-text',
    iconClass: 'text-sev-low-text',
    markerFill: 'var(--color-sev-low-fill)',
    markerStroke: 'var(--color-sev-low-text)',
  },
}

export const SEVERITIES: Severity[] = ['critical', 'high', 'medium', 'low']

/** Queue order: most severe first, then longest waiting (earliest flagged) first. */
export function compareRisks(a: Risk, b: Risk): number {
  return SEVERITY[a.severity].rank - SEVERITY[b.severity].rank || a.flaggedAt.getTime() - b.flaggedAt.getTime()
}
