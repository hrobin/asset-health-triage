import type { DecisionKind, Metric, Severity } from './action'

export type { DecisionKind, Metric, Reading, Severity } from './action'

export interface AiSuggestion {
  recommendation: DecisionKind
  /** The suggested next step, e.g. "Inspect within 24 hours." */
  nextStep: string
  /** 0–100 */
  confidence: number
  /** Evidence, starting with "Based on…". */
  reason: string
}

export interface Risk {
  id: string
  assetId: string
  /** e.g. "Transformer T-114" */
  assetName: string
  location: string
  /** Short description of the flagged issue. */
  issue: string
  severity: Severity
  flaggedAt: Date
  metric: Metric
  suggestion: AiSuggestion
}

export interface AuditEntry {
  id: string
  riskId: string
  assetId: string
  kind: DecisionKind | 'reopen'
  reason: string
  decidedBy: string
  decidedAt: Date
  aiRecommendation: DecisionKind
  workOrderId?: string
}
