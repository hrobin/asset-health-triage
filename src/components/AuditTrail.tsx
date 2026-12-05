import { useId } from 'react'
import type { AuditEntry } from '../types/risk'
import { AuditRow } from './AuditRow'

interface AuditTrailProps {
  /** Newest first. */
  entries: AuditEntry[]
  canReopen: (entry: AuditEntry) => boolean
  onReopen: (riskId: string) => void
}

/** Today's decisions. Append-only: reopening adds an entry rather than removing one. */
export function AuditTrail({ entries, canReopen, onReopen }: AuditTrailProps) {
  const headingId = useId()
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-2 rounded-md border border-border bg-surface p-4">
      <h2 id={headingId} className="text-base font-semibold">
        Today's decisions
      </h2>
      {entries.length === 0 ? (
        <p className="text-sm text-text-secondary">No decisions yet today.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {entries.map((e) => (
            <AuditRow key={e.id} entry={e} onReopen={canReopen(e) ? onReopen : undefined} />
          ))}
        </ul>
      )}
    </section>
  )
}
