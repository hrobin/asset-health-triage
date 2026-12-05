import { useId, useImperativeHandle, useRef, type Ref } from 'react'
import type { Risk } from '../types/risk'
import { useRovingFocus } from '../hooks/useRovingFocus'
import { RiskRow } from './RiskRow'

export interface RiskQueueHandle {
  /** Move keyboard focus to a row (or to the empty state when the queue is empty). */
  focusRow: (id: string | null) => void
}

interface RiskQueueProps {
  /** Already sorted by severity, then time flagged. */
  risks: Risk[]
  selectedId: string | null
  onOpen: (id: string) => void
  ref?: Ref<RiskQueueHandle>
}

/**
 * Triage queue as a listbox with a roving tabindex: Tab reaches the list once,
 * ↑/↓/Home/End move between rows, Enter or Space opens the focused row.
 */
export function RiskQueue({ risks, selectedId, onOpen, ref }: RiskQueueProps) {
  const headingId = useId()
  const hintId = useId()
  const emptyRef = useRef<HTMLParagraphElement>(null)
  const ids = risks.map((r) => r.id)
  const roving = useRovingFocus<HTMLLIElement>(ids, selectedId)

  useImperativeHandle(ref, () => ({
    focusRow: (id) => {
      if (id) roving.focusItem(id)
      else requestAnimationFrame(() => emptyRef.current?.focus())
    },
  }))

  return (
    <section aria-labelledby={headingId} className="flex flex-col rounded-md border border-border bg-surface">
      <header className="flex flex-col gap-1 border-b border-border px-4 py-3">
        <h2 id={headingId} className="text-base font-semibold">
          Open risks <span className="font-mono tabular-nums">({risks.length})</span>
        </h2>
        <p id={hintId} className="text-xs text-text-secondary">
          Sorted by severity, then time flagged. Use ↑ ↓ to move, Enter to open.
        </p>
      </header>

      {risks.length === 0 ? (
        <p ref={emptyRef} tabIndex={-1} className="px-4 py-6 text-sm text-text-secondary">
          No open risks. Monitoring is active; new risks will appear here.
        </p>
      ) : (
        <ul
          role="listbox"
          aria-labelledby={headingId}
          aria-describedby={hintId}
          onKeyDown={roving.onKeyDown}
          className="flex flex-col divide-y divide-border"
        >
          {risks.map((risk) => (
            <RiskRow
              key={risk.id}
              risk={risk}
              selected={risk.id === selectedId}
              onOpen={onOpen}
              {...roving.itemProps(risk.id)}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
