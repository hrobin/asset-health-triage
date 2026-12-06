import type { Action, AuditEntry, DecisionKind } from '../types/action'
import { compareActions } from '../lib/urgency'

export const CURRENT_USER = 'Maya'

export interface TriageState {
  actions: Action[]
  /** Oldest first; append-only. */
  audit: AuditEntry[]
  selectedId: string | null
  nextWorkOrder: number
}

export type TriageAction =
  | { type: 'open'; id: string }
  | { type: 'decide'; id: string; kind: DecisionKind; reason: string; at: Date }
  | { type: 'reopen'; id: string; at: Date }

export function initialState(actions: Action[]): TriageState {
  const sorted = [...actions].sort(compareActions)
  return { actions: sorted, audit: [], selectedId: sorted[0]?.id ?? null, nextWorkOrder: 4471 }
}

/** The latest audit entry for an action, if any. */
function latestEntry(audit: AuditEntry[], actionId: string): AuditEntry | undefined {
  for (let i = audit.length - 1; i >= 0; i--) if (audit[i].actionId === actionId) return audit[i]
  return undefined
}

/** Actions still waiting for a decision, in queue order. */
export function openActions(state: TriageState): Action[] {
  return state.actions.filter((a) => {
    const last = latestEntry(state.audit, a.id)
    return !last || last.kind === 'reopen'
  })
}

/** Whether this entry is the current decision on its action (and so can be reopened). */
export function isCurrentDecision(state: TriageState, entry: AuditEntry): boolean {
  return entry.kind !== 'reopen' && latestEntry(state.audit, entry.actionId) === entry
}

/** The row to open after deciding on `id`: the next one down, else the one above. */
export function nextAfter(state: TriageState, id: string): string | null {
  const open = openActions(state)
  const i = open.findIndex((r) => r.id === id)
  return open[i + 1]?.id ?? open[i - 1]?.id ?? null
}

export function triageReducer(state: TriageState, event: TriageAction): TriageState {
  switch (event.type) {
    case 'open':
      return { ...state, selectedId: event.id }

    case 'decide': {
      const item = state.actions.find((a) => a.id === event.id)
      if (!item) return state
      const workOrderId = event.kind === 'accept' ? `WO-${state.nextWorkOrder}` : undefined
      const entry: AuditEntry = {
        id: `${item.id}-${state.audit.length}`,
        actionId: item.id,
        assetId: item.assetId,
        kind: event.kind,
        reason: event.reason,
        decidedBy: CURRENT_USER,
        decidedAt: event.at,
        aiRecommendation: item.ai?.recommendation,
        workOrderId,
      }
      return {
        ...state,
        audit: [...state.audit, entry],
        selectedId: nextAfter(state, item.id),
        nextWorkOrder: workOrderId ? state.nextWorkOrder + 1 : state.nextWorkOrder,
      }
    }

    case 'reopen': {
      const item = state.actions.find((a) => a.id === event.id)
      if (!item) return state
      const entry: AuditEntry = {
        id: `${item.id}-${state.audit.length}`,
        actionId: item.id,
        assetId: item.assetId,
        kind: 'reopen',
        reason: '',
        decidedBy: CURRENT_USER,
        decidedAt: event.at,
        aiRecommendation: item.ai?.recommendation,
      }
      return { ...state, audit: [...state.audit, entry], selectedId: item.id }
    }
  }
}
