import type { Risk } from '../types/risk'
import { formatWhen } from '../lib/format'
import { AiSuggestionInline } from '../components/AiSuggestionInline'
import { SeverityIndicator } from '../components/SeverityIndicator'

/**
 * Design exploration (gallery only): stacked queue rows. Every line starts at
 * the same left edge, so severity icons and AI sparkles form straight lanes
 * without a separate column. Name first, severity second. The AI suggestion is
 * a violet sparkle with regular caption text, no container. Rows are static previews.
 */

function Time({ risk, className = '' }: { risk: Risk; className?: string }) {
  return (
    <span className={`text-caption text-text-secondary tabular-nums ${className}`}>
      <span className="sr-only">Flagged </span>
      <time dateTime={risk.flaggedAt.toISOString()}>{formatWhen(risk.flaggedAt)}</time>
    </span>
  )
}

/** B: mail-list rows (Outlook-style): name + time, severity + issue, AI suggestion. */
function RowMailList({ risk }: { risk: Risk }) {
  return (
    <div className="flex flex-col gap-1 px-4 py-3">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-body-bold">{risk.assetName}</span>
        <Time risk={risk} className="ml-auto" />
      </div>
      <p className="flex items-start gap-x-2 text-body text-text-secondary">
        <span className="shrink-0">
          <SeverityIndicator severity={risk.severity} />
        </span>
        <span aria-hidden="true">·</span>
        <span className="min-w-0">{risk.issue}</span>
      </p>
      <div>
        <AiSuggestionInline suggestion={risk.suggestion} />
      </div>
    </div>
  )
}

const VARIANT = {
  name: 'B. Mail-list rows',
  rationale:
    'Only the asset name is bold; severity is semibold, the issue regular gray, and the suggestion is caption text with a violet sparkle.',
}

export function QueueRowVariants({ risks }: { risks: Risk[] }) {
  return (
    <section aria-label={VARIANT.name} className="flex max-w-md flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-body-strong">{VARIANT.name}</h3>
        <p className="text-caption text-text-secondary">{VARIANT.rationale}</p>
      </div>
      <div className="rounded-md border border-border bg-surface">
        <p className="border-b border-border px-4 py-3 text-subtitle">
          Open risks <span className="tabular-nums">({risks.length})</span>
        </p>
        <ul className="flex flex-col divide-y divide-border">
          {risks.map((risk) => (
            <li key={risk.id}>
              <RowMailList risk={risk} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
