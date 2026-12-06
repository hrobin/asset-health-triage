import { useId, useRef, useState, type RefObject } from 'react'
import type { DecisionKind } from '../types/action'
import { Button } from './ui/Button'

/** Neutral error mark: a square, so it can't be mistaken for a severity shape. */
function ErrorIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="size-4 shrink-0">
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7.25" y="4" width="1.5" height="5" rx="0.75" fill="currentColor" />
      <circle cx="8" cy="11.25" r="1" fill="currentColor" />
    </svg>
  )
}

const NEEDS_REASON: Record<DecisionKind, boolean> = { accept: false, reject: true, escalate: true }

const MISSING_REASON: Record<DecisionKind, string> = {
  accept: '',
  reject: 'Add a reason to reject this action.',
  escalate: 'Add a reason to escalate this action.',
}

export interface DecisionState {
  reason: string
  setReason: (reason: string) => void
  error: string
  clearError: () => void
  fieldRef: RefObject<HTMLTextAreaElement | null>
  decide: (kind: DecisionKind) => void
}

/**
 * Decision state shared by the buttons (pane header) and the reason field
 * (under the header). A reason is required to reject or escalate; a missing
 * reason shows a neutral error and moves focus to the field.
 * Mount per action (key={action.id}) so the reason resets.
 */
export function useDecision(onDecide: (kind: DecisionKind, reason: string) => void): DecisionState {
  const fieldRef = useRef<HTMLTextAreaElement>(null)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')
  return {
    reason,
    setReason,
    error,
    clearError: () => setError(''),
    fieldRef,
    decide: (kind) => {
      const trimmed = reason.trim()
      if (NEEDS_REASON[kind] && !trimmed) {
        setError(MISSING_REASON[kind])
        fieldRef.current?.focus()
        return
      }
      setError('')
      onDecide(kind, trimmed)
    },
  }
}

/** Accept (primary), Reject (secondary), Escalate (ghost). */
export function DecisionButtons({ state, label }: { state: DecisionState; label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      <Button variant="primary" onClick={() => state.decide('accept')}>
        Accept
      </Button>
      <Button onClick={() => state.decide('reject')}>Reject</Button>
      <Button variant="ghost" onClick={() => state.decide('escalate')}>
        Escalate
      </Button>
    </div>
  )
}

/** Reason field: caption label and hint, border-strong outline, 2px on error with a neutral message. */
export function ReasonField({ state }: { state: DecisionState }) {
  const fieldId = useId()
  const errorId = useId()
  const { reason, setReason, error, clearError, fieldRef } = state
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={fieldId} className="text-caption text-text-secondary">
        Reason (required to reject or escalate, optional to accept)
      </label>
      <textarea
        ref={fieldRef}
        id={fieldId}
        rows={2}
        value={reason}
        onChange={(e) => {
          setReason(e.target.value)
          if (error && e.target.value.trim()) clearError()
        }}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full resize-y rounded-sm bg-surface px-3 py-2 text-body ${
          error ? 'border-2 border-border-strong' : 'border border-border-strong'
        }`}
      />
      {error && (
        <p id={errorId} className="flex items-center gap-1 text-body text-text-primary">
          <ErrorIcon />
          {error}
        </p>
      )}
    </div>
  )
}
