import { useId, useReducer, useRef, useState } from 'react'
import type { Action, DecisionKind } from '../types/action'
import { OPEN_ACTIONS_TREND, SAMPLE_ACTIONS } from '../data/actions'
import { DECISION_PAST } from '../lib/format'
import { now } from '../lib/now'
import {
  CURRENT_USER,
  initialState,
  isCurrentDecision,
  nextAfter,
  openActions,
  triageReducer,
} from '../state/triageReducer'
import { ActionList, type ActionListHandle } from '../components/ActionList'
import { AuditTrail } from '../components/AuditTrail'
import { DetailPane } from '../components/DetailPane'
import { TrendChart } from '../components/TrendChart'
import { useAnnounce } from '../components/ui/LiveRegion'

export function TriageScreen() {
  const [state, dispatch] = useReducer(triageReducer, SAMPLE_ACTIONS, initialState)
  const [confirmation, setConfirmation] = useState('')
  const listRef = useRef<ActionListHandle>(null)
  const detailHeadingRef = useRef<HTMLHeadingElement>(null)
  const announce = useAnnounce()

  const open = openActions(state)
  const selectedIndex = open.findIndex((a) => a.id === state.selectedId)
  const selected = open[selectedIndex] ?? null

  const openAction = (id: string) => {
    dispatch({ type: 'open', id })
    requestAnimationFrame(() => detailHeadingRef.current?.focus())
  }

  const decide = (action: Action, kind: DecisionKind, reason: string) => {
    const next = nextAfter(state, action.id)
    const name = `${action.title}, ${action.assetId}`
    const message =
      kind === 'accept'
        ? `Accepted ${name}. Work order WO-${state.nextWorkOrder} created for the ${action.workOrder.crew}.`
        : kind === 'reject'
          ? `Rejected ${name}. No action taken.`
          : `Escalated ${name} to an asset specialist.`
    dispatch({ type: 'decide', id: action.id, kind, reason, at: now() })
    setConfirmation(message)
    announce(message)
    listRef.current?.focusRow(next)
  }

  const reopen = (actionId: string) => {
    const action = state.actions.find((a) => a.id === actionId)
    if (!action) return
    dispatch({ type: 'reopen', id: actionId, at: now() })
    const message = `${DECISION_PAST.reopen} ${action.title}, ${action.assetId}. It's back in the list.`
    setConfirmation(message)
    announce(message)
    listRef.current?.focusRow(actionId)
  }

  return (
    <main id="main" className="flex min-h-screen flex-col gap-4 bg-surface p-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-title">Morning triage</h1>
        <p className="text-caption text-text-secondary">
          Northeast region · <span className="tabular-nums">{open.length}</span>{' '}
          {open.length === 1 ? 'action' : 'actions'} · Updated 06:00 · Signed in as {CURRENT_USER}
        </p>
        <p className="text-caption text-text-secondary">
          Prototype: sample data. Work orders and escalations are simulated.
        </p>
      </header>

      <TrendCard open={open} />

      <div className="flex flex-col items-stretch lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-4 lg:pr-6">
          {confirmation && (
            <p className="rounded-md border border-text-secondary bg-surface px-4 py-2 text-body">{confirmation}</p>
          )}
          <ActionList ref={listRef} actions={open} selectedId={selected?.id ?? null} onOpen={openAction} />
          <AuditTrail
            entries={[...state.audit].reverse()}
            canReopen={(e) => isCurrentDecision(state, e)}
            onReopen={reopen}
          />
        </div>

        {selected ? (
          <DetailPane
            key={selected.id}
            action={selected}
            position={selectedIndex + 1}
            total={open.length}
            onDecide={(kind, reason) => decide(selected, kind, reason)}
            onEscape={() => listRef.current?.focusRow(selected.id)}
            headingRef={detailHeadingRef}
          />
        ) : (
          <p className="border-t border-border p-6 text-body text-text-secondary lg:w-detail-pane lg:shrink-0 lg:border-t-0 lg:border-l">
            {open.length ? 'Select an action to see its details.' : 'Every action has a decision.'}
          </p>
        )}
      </div>
    </main>
  )
}

/** Today's counts from the open actions, beside the 30-day trend. */
function TrendCard({ open }: { open: Action[] }) {
  const headingId = useId()
  const critical = open.filter((a) => a.severity === 'critical').length
  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full max-w-trend-card flex-col gap-3 rounded-md border border-border bg-surface p-4"
    >
      <h2 id={headingId} className="text-subtitle">
        Open actions, 30-day trend
      </h2>
      <div className="flex flex-col gap-6 sm:flex-row">
        <dl className="flex shrink-0 flex-row gap-6 sm:flex-col sm:gap-3">
          <div className="flex flex-col gap-1">
            <dt className="text-caption text-text-secondary">Open actions now</dt>
            <dd className="text-title tabular-nums">{open.length}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-caption text-text-secondary">Critical</dt>
            <dd className="text-title tabular-nums">{critical}</dd>
          </div>
        </dl>
        <div className="min-w-0 flex-1">
          <TrendChart metric={OPEN_ACTIONS_TREND} title="Open actions at 06:00, last 30 days" height={180} />
        </div>
      </div>
    </section>
  )
}
