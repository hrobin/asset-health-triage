import { useId, useImperativeHandle, useRef, type Ref } from 'react'
import type { Action } from '../types/action'
import { useRovingFocus } from '../hooks/useRovingFocus'
import { ActionRow } from './ActionRow'

export interface ActionListHandle {
  /** Move keyboard focus to a row (or to the empty state when the list is empty). */
  focusRow: (id: string | null) => void
}

interface ActionListProps {
  /** Already sorted by urgency (compareActions). */
  actions: Action[]
  selectedId: string | null
  onOpen: (id: string) => void
  title?: string
  ref?: Ref<ActionListHandle>
}

/**
 * Action list as a listbox with a roving tabindex: Tab reaches the list once,
 * ↑/↓/Home/End move between rows, Enter or Space opens the focused row.
 */
export function ActionList({
  actions,
  selectedId,
  onOpen,
  title = 'Actions ordered by severity and impact',
  ref,
}: ActionListProps) {
  const headingId = useId()
  const hintId = useId()
  const emptyRef = useRef<HTMLParagraphElement>(null)
  const roving = useRovingFocus<HTMLLIElement>(
    actions.map((a) => a.id),
    selectedId,
  )

  useImperativeHandle(ref, () => ({
    focusRow: (id) => {
      if (id) roving.focusItem(id)
      else requestAnimationFrame(() => emptyRef.current?.focus())
    },
  }))

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3 rounded-md border border-border bg-surface p-4">
      <div className="flex flex-col gap-1">
        <h2 id={headingId} className="text-subtitle">
          {title}
        </h2>
        <p id={hintId} className="text-caption text-text-secondary">
          Use ↑ ↓ to move, Enter to open.
        </p>
      </div>

      {actions.length === 0 ? (
        <p ref={emptyRef} tabIndex={-1} className="text-body text-text-secondary">
          No open actions. Monitoring is active; new actions will appear here.
        </p>
      ) : (
        <ul role="listbox" aria-labelledby={headingId} aria-describedby={hintId} onKeyDown={roving.onKeyDown}>
          {actions.map((action) => (
            <ActionRow
              key={action.id}
              action={action}
              selected={action.id === selectedId}
              onOpen={onOpen}
              {...roving.itemProps(action.id)}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
