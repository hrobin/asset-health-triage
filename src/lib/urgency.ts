import type { Action, ImpactLevel, Severity } from '../types/action'
import { SEVERITY } from './severity'

/**
 * Urgency tier for each severity × impact pair (1 = first). Illustrative
 * policy from PRODUCT.md: the utility sets the real table, not the design.
 */
export const URGENCY: Record<Severity, Record<ImpactLevel, number>> = {
  critical: { high: 1, moderate: 2, low: 3 },
  high: { high: 1, moderate: 3, low: 4 },
  medium: { high: 1, moderate: 3, low: 4 },
  low: { high: 3, moderate: 4, low: 5 },
}

export const IMPACT_LABEL: Record<ImpactLevel, string> = {
  high: 'High impact',
  moderate: 'Moderate impact',
  low: 'Low impact',
}

/**
 * List order: urgency tier, then severity, then standard procedures before AI
 * suggestions, then longest waiting (earliest flagged) first.
 */
export function compareActions(a: Action, b: Action): number {
  return (
    URGENCY[a.severity][a.impact.level] - URGENCY[b.severity][b.impact.level] ||
    SEVERITY[a.severity].rank - SEVERITY[b.severity].rank ||
    Number(a.source === 'suggested') - Number(b.source === 'suggested') ||
    a.flaggedAt.getTime() - b.flaggedAt.getTime()
  )
}
