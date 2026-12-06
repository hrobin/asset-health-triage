import { useRef, useState, type RefObject } from 'react'
import type { DecisionKind } from '../types/action'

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
