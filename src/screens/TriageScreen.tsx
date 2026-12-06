import { useReducer, useRef, useState, type KeyboardEvent } from 'react'
import type { DecisionKind, Risk } from '../types/risk'
import { SAMPLE_RISKS } from '../data/risks'
import { DECISION_PAST, formatDay, formatWhen } from '../lib/format'
import { now } from '../lib/now'
import {
  CURRENT_USER,
  initialState,
  isCurrentDecision,
  nextAfter,
  openRisks,
  triageReducer,
} from '../state/triageReducer'
import { AiSuggestion } from '../components/AiSuggestion'
import { AuditTrail } from '../components/AuditTrail'
import { DecisionPanel } from '../components/DecisionPanel'
import { HealthTile } from '../components/HealthTile'
import { RiskQueue, type RiskQueueHandle } from '../components/RiskQueue'
import { SeverityBadge } from '../components/SeverityBadge'
import { TrendChart } from '../components/TrendChart'
import { useAnnounce } from '../components/ui/LiveRegion'
import { VisuallyHidden } from '../components/ui/VisuallyHidden'

export function TriageScreen() {
  const [state, dispatch] = useReducer(triageReducer, SAMPLE_RISKS, initialState)
  const [confirmation, setConfirmation] = useState('')
  const queueRef = useRef<RiskQueueHandle>(null)
  const detailHeadingRef = useRef<HTMLHeadingElement>(null)
  const announce = useAnnounce()

  const open = openRisks(state)
  const selected = open.find((r) => r.id === state.selectedId) ?? null

  const openRisk = (id: string) => {
    dispatch({ type: 'open', id })
    requestAnimationFrame(() => detailHeadingRef.current?.focus())
  }

  const decide = (risk: Risk, kind: DecisionKind, reason: string) => {
    const next = nextAfter(state, risk.id)
    const message =
      kind === 'accept'
        ? `Accepted ${risk.assetId}. Work order WO-${state.nextWorkOrder} created.`
        : kind === 'reject'
          ? `Rejected ${risk.assetId} as a false alarm.`
          : `Escalated ${risk.assetId} to a senior engineer.`
    dispatch({ type: 'decide', id: risk.id, kind, reason, at: now() })
    setConfirmation(message)
    announce(message)
    queueRef.current?.focusRow(next)
  }

  const reopen = (riskId: string) => {
    const risk = state.risks.find((r) => r.id === riskId)
    if (!risk) return
    dispatch({ type: 'reopen', id: riskId, at: now() })
    const message = `${DECISION_PAST.reopen} ${risk.assetId}. It's back in the queue.`
    setConfirmation(message)
    announce(message)
    queueRef.current?.focusRow(riskId)
  }

  // Esc from anywhere in the detail returns focus to that risk's row.
  const onDetailKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && selected) {
      event.preventDefault()
      queueRef.current?.focusRow(selected.id)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border bg-surface px-6 py-3">
        <h1 className="text-title">Asset Health Triage</h1>
        <p className="text-caption text-text-secondary">
          Overnight risks, {formatDay(now())} · Signed in as {CURRENT_USER}
        </p>
        <p className="text-caption text-text-secondary sm:ml-auto">
          Prototype: sample data. Work orders and escalations are simulated.
        </p>
      </header>

      {/* Fluent 2 spacing: 24px page gutter, 16px between cards. */}
      <main id="main" className="grid flex-1 items-start gap-4 p-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <RiskQueue ref={queueRef} risks={open} selectedId={selected?.id ?? null} onOpen={openRisk} />
        </div>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-3">
          {confirmation && (
            <p className="rounded-md border border-text-secondary bg-surface px-4 py-2 text-body">{confirmation}</p>
          )}

          {selected ? (
            <section
              aria-labelledby="detail-heading"
              onKeyDown={onDetailKeyDown}
              className="flex flex-col gap-4 rounded-md border border-border bg-surface p-4"
            >
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <SeverityBadge severity={selected.severity} />
                  <h2 id="detail-heading" ref={detailHeadingRef} tabIndex={-1} className="text-subtitle">
                    {selected.assetName}
                    <VisuallyHidden>, {selected.location}</VisuallyHidden>
                  </h2>
                </div>
                <p className="text-caption text-text-secondary">{selected.location}</p>
                <p className="text-body">{selected.issue}</p>
                <p className="text-caption text-text-secondary tabular-nums">
                  Flagged <time dateTime={selected.flaggedAt.toISOString()}>{formatWhen(selected.flaggedAt)}</time>
                </p>
              </div>

              {/* Decision sits right under the AI suggestion so Maya can act without scrolling. */}
              <AiSuggestion suggestion={selected.suggestion} />
              <DecisionPanel
                key={selected.id}
                assetName={selected.assetName}
                onDecide={(kind, reason) => decide(selected, kind, reason)}
              />
              <HealthTile metric={selected.metric} />
              <TrendChart metric={selected.metric} severity={selected.severity} />
              <p className="text-caption text-text-secondary">Press Esc to return to the queue.</p>
            </section>
          ) : (
            <p className="rounded-md border border-border bg-surface p-4 text-body text-text-secondary">
              {open.length ? 'Select a risk to see its details.' : 'All risks have a decision.'}
            </p>
          )}

          <AuditTrail
            entries={[...state.audit].reverse()}
            canReopen={(e) => isCurrentDecision(state, e)}
            onReopen={reopen}
          />
        </div>
      </main>
    </div>
  )
}
