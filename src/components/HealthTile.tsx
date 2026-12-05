import { useId } from 'react'
import type { Metric, Severity } from '../types/risk'
import { formatValue, formatWhen, isOutOfRange } from '../lib/format'
import { Sparkline } from './Sparkline'

/** Current value (mono, tabular, with unit and time taken) + neutral sparkline. */
export function HealthTile({ metric, severity }: { metric: Metric; severity: Severity }) {
  const headingId = useId()
  const latest = metric.readings[metric.readings.length - 1]
  const out = isOutOfRange(metric, latest.value)
  const v = (n: number) => formatValue(n, metric.unit, metric.decimals)

  return (
    <section aria-labelledby={headingId} className="flex flex-wrap items-center gap-4 rounded-md border border-border bg-surface p-4">
      <div className="flex flex-col gap-1">
        <h3 id={headingId} className="text-xs font-medium text-text-secondary">
          {metric.name}, latest reading
        </h3>
        <p className="font-mono text-xl font-semibold tabular-nums">{v(latest.value)}</p>
        <p className="text-xs text-text-secondary">
          {out ? `${metric.direction === 'above' ? 'Above' : 'Below'} the ${v(metric.threshold)} threshold` : `Within the ${v(metric.threshold)} threshold`}
        </p>
        <p className="font-mono text-xs text-text-secondary tabular-nums">
          Taken <time dateTime={latest.takenAt.toISOString()}>{formatWhen(latest.takenAt)}</time>
        </p>
      </div>
      <Sparkline metric={metric} severity={severity} />
    </section>
  )
}
