import { useId } from 'react'
import type { Metric, Severity } from '../types/risk'
import { scaleFor } from '../lib/chart'
import { formatDateTime, formatDay, formatValue, isOutOfRange, summarizeTrend, thresholdCrossings } from '../lib/format'
import { ThresholdMarker } from './ThresholdMarker'

const BOX = { width: 640, height: 240, top: 28, right: 24, bottom: 40, left: 56 }
const TICKS = 4

/**
 * Line chart with title, labeled axes and units. Series are told apart by line
 * style, markers and direct labels, not color. Text summary always visible;
 * data table in a disclosure.
 */
export function TrendChart({ metric, severity }: { metric: Metric; severity: Severity }) {
  const headingId = useId()
  const summaryId = useId()
  const { x, y, lo, hi } = scaleFor(metric, BOX)
  const { readings, unit, decimals } = metric
  const v = (n: number) => formatValue(n, unit, decimals)
  const crossings = new Set(thresholdCrossings(metric))
  const points = readings.map((r, i) => `${x(i)},${y(r.value)}`).join(' ')
  const ticks = Array.from({ length: TICKS + 1 }, (_, i) => lo + ((hi - lo) * i) / TICKS)
  const tyThreshold = y(metric.threshold)
  const right = BOX.width - BOX.right
  const bottom = BOX.height - BOX.bottom
  const label = { fill: 'var(--color-text-secondary)', fontSize: 12, fontFamily: 'var(--font-mono)' }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-2 rounded-md border border-border bg-surface p-4">
      <h3 id={headingId} className="text-sm font-semibold">
        {metric.name}, last {readings.length} days
      </h3>

      {/* Keeps chart text legible on narrow screens: the chart scrolls sideways in its own box. */}
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${metric.name} chart, scrolls sideways`}>
        <svg
          viewBox={`0 0 ${BOX.width} ${BOX.height}`}
          role="img"
          aria-labelledby={headingId}
          aria-describedby={summaryId}
          className="h-auto w-full min-w-xl"
        >
          {/* Y axis: gridlines (decorative) and labeled ticks */}
          <text x={BOX.left} y={14} {...label}>
            {metric.name} ({unit})
          </text>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={BOX.left} x2={right} y1={y(t)} y2={y(t)} stroke="var(--color-border)" />
              <text x={BOX.left - 8} y={y(t) + 4} textAnchor="end" {...label}>
                {t.toFixed(decimals)}
              </text>
            </g>
          ))}

          {/* X axis: date labels every 3 days, counted back from the latest */}
          <line x1={BOX.left} x2={right} y1={bottom} y2={bottom} stroke="var(--color-text-secondary)" />
          {readings.map((r, i) =>
            (readings.length - 1 - i) % 3 === 0 ? (
              <text key={i} x={x(i)} y={bottom + 16} textAnchor="middle" {...label}>
                {formatDay(r.takenAt)}
              </text>
            ) : null,
          )}
          <text x={right} y={BOX.height - 4} textAnchor="end" {...label}>
            Date (daily reading, 06:00)
          </text>

          {/* Threshold: dashed, directly labeled */}
          <line
            x1={BOX.left}
            x2={right}
            y1={tyThreshold}
            y2={tyThreshold}
            stroke="var(--color-text-secondary)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <text
            x={BOX.left + 6}
            y={metric.direction === 'above' ? tyThreshold - 6 : tyThreshold + 16}
            stroke="var(--color-surface)"
            strokeWidth="4"
            paintOrder="stroke"
            {...label}
          >
            Threshold {v(metric.threshold)}
          </text>

          {/* Readings: solid neutral line with point markers */}
          <polyline points={points} fill="none" stroke="var(--color-text-secondary)" strokeWidth="2" strokeLinejoin="round" />
          {readings.map((r, i) =>
            crossings.has(r) ? (
              <ThresholdMarker key={i} severity={severity} x={x(i)} y={y(r.value)} size={14} />
            ) : (
              <circle key={i} cx={x(i)} cy={y(r.value)} r="3" fill="var(--color-surface)" stroke="var(--color-text-secondary)" strokeWidth="1.5" />
            ),
          )}
        </svg>
      </div>

      <p id={summaryId} className="text-dense text-text-secondary">
        {summarizeTrend(metric)}
      </p>

      <details className="text-dense">
        <summary className="inline-flex h-6 cursor-pointer items-center font-medium text-accent">Show data table</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left">
            <caption className="sr-only">{metric.name} readings, oldest first</caption>
            <thead className="text-xs text-text-secondary">
              <tr className="border-b border-border">
                <th scope="col" className="py-1 pr-4 font-medium">Taken</th>
                <th scope="col" className="py-1 pr-4 font-medium">
                  {metric.name} ({unit})
                </th>
                <th scope="col" className="py-1 font-medium">Threshold {v(metric.threshold)}</th>
              </tr>
            </thead>
            <tbody className="font-mono tabular-nums">
              {readings.map((r) => (
                <tr key={r.takenAt.getTime()} className="border-b border-border">
                  <td className="py-1 pr-4">{formatDateTime(r.takenAt)}</td>
                  <td className="py-1 pr-4">{v(r.value)}</td>
                  <td className="py-1 font-sans">
                    {isOutOfRange(metric, r.value) ? `${metric.direction === 'above' ? 'Above' : 'Below'}` : 'Within'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  )
}
