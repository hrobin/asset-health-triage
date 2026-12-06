export type Severity = 'critical' | 'high' | 'medium' | 'low'

export type DecisionKind = 'accept' | 'reject' | 'escalate'

/** Impact level from the asset register (recorded fact, not an AI estimate). */
export type ImpactLevel = 'high' | 'moderate' | 'low'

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
  /** Omitted for series with no threshold (e.g. open-action counts). */
  threshold?: number
  /** Whether a reading is out of range when above or below the threshold. */
  direction?: 'above' | 'below'
  /** X-axis title. Default "Date (daily reading, 06:00)". */
  axisLabel?: string
  /** Oldest first. */
  readings: Reading[]
}

export interface Impact {
  level: ImpactLevel
  /** e.g. "Mercy Hospital, no backup" */
  detail: string
}

export interface WorkOrderPlan {
  /** e.g. "Riverside crew" */
  crew: string
  dueAt: Date
  procedure: string
}

/** The AI's view of an action. Present on every Suggested action. */
export interface AiView {
  likelyCause: string
  /** 0–100 */
  confidence: number
  /** e.g. "Right 9 of 10 times on similar cases here" */
  trackRecord: string
  /** What the AI recommends Maya decides, for "AI followed / overridden". */
  recommendation: DecisionKind
}

/** One recommended action on one asset. */
export interface Action {
  id: string
  /** The action, e.g. "Take oil sample". */
  title: string
  assetId: string
  /** e.g. "Transformer T-31" */
  assetName: string
  location: string
  severity: Severity
  impact: Impact
  /** standard = a standard procedure (no tag); suggested = proposed by the AI. */
  source: 'standard' | 'suggested'
  /** Plain-language reason for its place in the list. */
  rankReason: string
  flaggedAt: Date
  metric: Metric
  workOrder: WorkOrderPlan
  ai?: AiView
}

export interface AuditEntry {
  id: string
  actionId: string
  assetId: string
  kind: DecisionKind | 'reopen'
  reason: string
  decidedBy: string
  decidedAt: Date
  /** Absent when the action had no AI view. */
  aiRecommendation?: DecisionKind
  workOrderId?: string
}
