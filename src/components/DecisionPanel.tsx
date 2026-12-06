import { useId, useRef, useState } from 'react'
import type { DecisionKind } from '../types/risk'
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
  reject: 'Add a reason to reject this risk.',
  escalate: 'Add a reason to escalate this risk.',
}

interface DecisionPanelProps {
  assetName: string
  onDecide: (kind: DecisionKind, reason: string) => void
}

/**
 * Accept (primary), Reject and Escalate (secondary). A reason is required to
 * reject or escalate. Errors are neutral (icon + thick border-strong outline +
 * text, no severity color), linked to the field, and focus moves to the field.
 * Render with key={risk.id} so the reason resets per risk.
 */
export function DecisionPanel({ assetName, onDecide }: DecisionPanelProps) {
  const headingId = useId()
  const fieldId = useId()
  const hintId = useId()
  const errorId = useId()
  const fieldRef = useRef<HTMLTextAreaElement>(null)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  const decide = (kind: DecisionKind) => {
    const trimmed = reason.trim()
    if (NEEDS_REASON[kind] && !trimmed) {
      setError(MISSING_REASON[kind])
      fieldRef.current?.focus()
      return
    }
    setError('')
    onDecide(kind, trimmed)
  }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="text-body-strong">
        Your decision
      </h3>

      <div className="flex flex-col gap-1">
        <label htmlFor={fieldId} className="text-body-strong">
          Reason
        </label>
        <p id={hintId} className="text-caption text-text-secondary">
          Required to reject or escalate. Optional to accept.
        </p>
        <textarea
          ref={fieldRef}
          id={fieldId}
          rows={2}
          value={reason}
          onChange={(e) => {
            setReason(e.target.value)
            if (error && e.target.value.trim()) setError('')
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${errorId} ${hintId}` : hintId}
          className={`w-full resize-y rounded-sm bg-surface px-3 py-2 text-body ${
            error ? 'border-2 border-border-strong' : 'border border-border-strong'
          }`}
        />
        {error && (
          <p id={errorId} className="flex items-center gap-1 text-body-strong text-text-primary">
            <ErrorIcon />
            {error}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={`Decision for ${assetName}`}>
        <Button variant="primary" onClick={() => decide('accept')}>
          Accept
        </Button>
        <Button onClick={() => decide('reject')}>Reject</Button>
        <Button onClick={() => decide('escalate')}>Escalate</Button>
      </div>
    </section>
  )
}
