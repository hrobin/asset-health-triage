import type { KeyboardEvent, Ref } from 'react'
import type { Risk } from '../types/risk'
import { DECISION_LABEL, formatConfidence, formatWhen } from '../lib/format'
import { SeverityBadge } from './SeverityBadge'
import { SparkleIcon } from './SparkleIcon'
import { VisuallyHidden } from './ui/VisuallyHidden'

interface RiskRowProps {
  risk: Risk
  selected: boolean
  onOpen: (id: string) => void
  // Roving-focus props from useRovingFocus
  ref: Ref<HTMLLIElement>
  tabIndex: number
  onFocus: () => void
}

/** One option in the queue listbox. Selected = accent bar + subtle background + aria-selected. */
export function RiskRow({ risk, selected, onOpen, ref, tabIndex, onFocus }: RiskRowProps) {
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpen(risk.id)
    }
  }

  return (
    <li
      ref={ref}
      id={`row-${risk.id}`}
      role="option"
      aria-selected={selected}
      tabIndex={tabIndex}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
      onClick={() => onOpen(risk.id)}
      className={`flex cursor-pointer flex-col gap-1 border-l-4 px-3 py-2 ${
        selected ? 'border-accent bg-accent-subtle' : 'border-transparent hover:bg-surface-raised'
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <SeverityBadge severity={risk.severity} />
        <span className="font-mono text-sm font-semibold tabular-nums">{risk.assetId}</span>
        <span className="ml-auto font-mono text-xs text-text-secondary tabular-nums">
          <VisuallyHidden>Flagged </VisuallyHidden>
          <time dateTime={risk.flaggedAt.toISOString()}>{formatWhen(risk.flaggedAt)}</time>
        </span>
      </div>
      <p className="text-dense text-text-primary">{risk.issue}</p>
      <p className="flex items-center gap-1 text-xs text-text-secondary">
        <SparkleIcon className="text-ai-text" />
        <span>
          Suggested: {DECISION_LABEL[risk.suggestion.recommendation]} · {formatConfidence(risk.suggestion.confidence)}
        </span>
      </p>
    </li>
  )
}
