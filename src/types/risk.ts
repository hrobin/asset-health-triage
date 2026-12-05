export type Severity = 'critical' | 'high' | 'medium' | 'low'

export type DecisionKind = 'accept' | 'reject' | 'escalate'

export interface Reading {
  takenAt: Date
  value: number
}

export interface Metric {
  /** Sentence-case name, e.g. "Oil temperature". */
  name: string
  /** Unit as shown after the number, e.g. "°C", "mm/s", "ppm". */
  unit: string
  decimals: number
  threshold: number
  /** Whether a reading is out of range when above or below the threshold. */
  direction: 'above' | 'below'
  /** Oldest first. */
  readings: Reading[]
}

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
