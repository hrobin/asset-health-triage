import type { AuditEntry } from '../types/action'
import { DECISION_PAST, formatWhen } from '../lib/format'
import { Button } from './ui/Button'
import { Tag } from './ui/Tag'

/** Who, decision, when (tabular-nums), and whether the AI suggestion was followed. */
export function AuditRow({ entry, onReopen }: { entry: AuditEntry; onReopen?: (actionId: string) => void }) {
  const followed = entry.kind === entry.aiRecommendation

  return (
    <li className="flex flex-col gap-1 py-2">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <time dateTime={entry.decidedAt.toISOString()} className="text-caption text-text-secondary tabular-nums">
          {formatWhen(entry.decidedAt)}
        </time>
        <span className="asset-id text-body-strong">{entry.assetId}</span>
        <span className="text-body">
          {DECISION_PAST[entry.kind]} by {entry.decidedBy}
        </span>
        {entry.kind !== 'reopen' && entry.aiRecommendation && (
          <Tag>{followed ? 'AI followed' : 'AI overridden'}</Tag>
        )}
        {entry.workOrderId && <span className="asset-id text-caption text-text-secondary">{entry.workOrderId}</span>}
        {onReopen && (
          <Button variant="ghost" className="ml-auto" onClick={() => onReopen(entry.actionId)}>
            Reopen<span className="sr-only"> {entry.assetId}</span>
          </Button>
        )}
      </div>
      {entry.reason && <p className="text-caption text-text-secondary">Reason: {entry.reason}</p>}
    </li>
  )
}
