import { useId } from 'react'
import type { Metric } from '../types/risk'
import { formatValue, formatWhen, isOutOfRange } from '../lib/format'

/**
 * Latest reading: value (title style, tabular, with unit), threshold status and
 * when it was taken. No sparkline: the trend chart below covers the trend.
 */
export function HealthTile({ metric }: { metric: Metric }) {
  const headingId = useId()
  const latest = metric.readings[metric.readings.length - 1]
  const out = isOutOfRange(metric, latest.value)
  const v = (n: number) => formatValue(n, metric.unit, metric.decimals)

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3 rounded-md border border-border bg-surface p-3">
      <h3 id={headingId} className="text-body-strong">
        {metric.name}, latest reading
      </h3>
      <div className="flex flex-col gap-1">
        <p className="text-title tabular-nums">{v(latest.value)}</p>
        <p className="text-body text-text-secondary">
          {out
            ? `${metric.direction === 'above' ? 'Above' : 'Below'} the ${v(metric.threshold ?? 0)} threshold`
            : `Within the ${v(metric.threshold ?? 0)} threshold`}
        </p>
        <p className="text-caption text-text-secondary tabular-nums">
          Taken <time dateTime={latest.takenAt.toISOString()}>{formatWhen(latest.takenAt)}</time>
        </p>
      </div>
    </section>
  )
}
