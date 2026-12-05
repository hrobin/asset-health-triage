import type { AuditEntry } from '../types/risk'
import { DECISION_PAST, formatWhen } from '../lib/format'
import { Button } from './ui/Button'

/** Who, decision, when (mono), and whether the AI suggestion was followed. */
export function AuditRow({ entry, onReopen }: { entry: AuditEntry; onReopen?: (riskId: string) => void }) {
  const followed = entry.kind !== 'reopen' && entry.kind === entry.aiRecommendation

  return (
    <li className="flex flex-col gap-1 py-2">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <time dateTime={entry.decidedAt.toISOString()} className="font-mono text-xs text-text-secondary tabular-nums">
          {formatWhen(entry.decidedAt)}
        </time>
        <span className="font-mono text-sm font-semibold">{entry.assetId}</span>
        <span className="text-sm">
          {DECISION_PAST[entry.kind]} by {entry.decidedBy}
        </span>
        {entry.kind !== 'reopen' && (
          <span className="rounded-sm border border-text-secondary px-1 text-xs text-text-secondary">
            {followed ? 'AI followed' : 'AI overridden'}
          </span>
        )}
        {entry.workOrderId && <span className="font-mono text-xs text-text-secondary">{entry.workOrderId}</span>}
        {onReopen && (
          <Button variant="ghost" className="ml-auto" onClick={() => onReopen(entry.riskId)}>
            Reopen<span className="sr-only"> {entry.assetId}</span>
          </Button>
        )}
      </div>
      {entry.reason && <p className="text-dense text-text-secondary">Reason: {entry.reason}</p>}
    </li>
  )
}
