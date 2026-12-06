import type { AuditEntry, DecisionKind, Risk } from '../types/risk'
import { compareRisks } from '../lib/severity'

export const CURRENT_USER = 'Maya'

export interface TriageState {
  risks: Risk[]
  /** Oldest first; append-only. */
  audit: AuditEntry[]
  selectedId: string | null
  nextWorkOrder: number
}

export type TriageAction =
  | { type: 'open'; id: string }
  | { type: 'decide'; id: string; kind: DecisionKind; reason: string; at: Date }
  | { type: 'reopen'; id: string; at: Date }

export function initialState(risks: Risk[]): TriageState {
  const sorted = [...risks].sort(compareRisks)
  return { risks: sorted, audit: [], selectedId: sorted[0]?.id ?? null, nextWorkOrder: 4471 }
}

/** The latest audit entry for a risk, if any. */
function latestEntry(audit: AuditEntry[], riskId: string): AuditEntry | undefined {
  for (let i = audit.length - 1; i >= 0; i--) if (audit[i].riskId === riskId) return audit[i]
  return undefined
}

/** Risks still waiting for a decision, in queue order. */
export function openRisks(state: TriageState): Risk[] {
  return state.risks.filter((r) => {
    const last = latestEntry(state.audit, r.id)
    return !last || last.kind === 'reopen'
  })
}

/** Whether this entry is the current decision on its risk (and so can be reopened). */
export function isCurrentDecision(state: TriageState, entry: AuditEntry): boolean {
  return entry.kind !== 'reopen' && latestEntry(state.audit, entry.riskId) === entry
}

/** The row to open after deciding on `id`: the next one down, else the one above. */
export function nextAfter(state: TriageState, id: string): string | null {
  const open = openRisks(state)
  const i = open.findIndex((r) => r.id === id)
  return open[i + 1]?.id ?? open[i - 1]?.id ?? null
}

export function triageReducer(state: TriageState, action: TriageAction): TriageState {
  switch (action.type) {
    case 'open':
      return { ...state, selectedId: action.id }

    case 'decide': {
      const risk = state.risks.find((r) => r.id === action.id)
      if (!risk) return state
      const workOrderId = action.kind === 'accept' ? `WO-${state.nextWorkOrder}` : undefined
      const entry: AuditEntry = {
        id: `${risk.id}-${state.audit.length}`,
        riskId: risk.id,
        assetId: risk.assetId,
        kind: action.kind,
        reason: action.reason,
        decidedBy: CURRENT_USER,
        decidedAt: action.at,
        aiRecommendation: risk.suggestion.recommendation,
        workOrderId,
      }
      return {
        ...state,
        audit: [...state.audit, entry],
        selectedId: nextAfter(state, risk.id),
        nextWorkOrder: workOrderId ? state.nextWorkOrder + 1 : state.nextWorkOrder,
      }
    }

    case 'reopen': {
      const risk = state.risks.find((r) => r.id === action.id)
      if (!risk) return state
      const entry: AuditEntry = {
        id: `${risk.id}-${state.audit.length}`,
        riskId: risk.id,
        assetId: risk.assetId,
        kind: 'reopen',
        reason: '',
        decidedBy: CURRENT_USER,
        decidedAt: action.at,
        aiRecommendation: risk.suggestion.recommendation,
      }
      return { ...state, audit: [...state.audit, entry], selectedId: risk.id }
    }
  }
}
