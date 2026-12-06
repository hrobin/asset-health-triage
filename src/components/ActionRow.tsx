import type { KeyboardEvent, Ref } from 'react'
import type { Action } from '../types/action'
import { ImpactText } from './ImpactText'
import { SeverityBadge } from './SeverityBadge'
import { Tag } from './ui/Tag'

interface ActionRowProps {
  action: Action
  selected: boolean
  onOpen: (id: string) => void
  // Roving-focus props from useRovingFocus
  ref: Ref<HTMLLIElement>
  tabIndex: number
  onFocus: () => void
}

/**
 * One option in the action list (List row, DESIGN.md). Title, then the Inline
 * severity badge and impact. "Suggested" only on actions the AI proposed; no
 * tag means a standard procedure. Selected = accent bar + accent-subtle + aria-selected.
 */
export function ActionRow({ action, selected, onOpen, ref, tabIndex, onFocus }: ActionRowProps) {
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpen(action.id)
    }
  }

  return (
    <li
      ref={ref}
      id={`row-${action.id}`}
      role="option"
      aria-selected={selected}
      tabIndex={tabIndex}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
      onClick={() => onOpen(action.id)}
      className={`flex cursor-pointer items-start gap-3 border-l-4 py-2 pr-3 pl-3 ${
        selected ? 'border-accent bg-accent-subtle' : 'border-transparent hover:bg-surface-raised'
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-body-strong">
          {action.title} · <span className="asset-id">{action.assetId}</span>
        </p>
        <p className="flex flex-wrap items-center gap-x-2 text-caption">
          <SeverityBadge severity={action.severity} variant="inline" />
          <ImpactText impact={action.impact} />
        </p>
      </div>
      {action.source === 'suggested' && (
        <span className="pt-0.5">
          <Tag variant="ai" />
        </span>
      )}
    </li>
  )
}
