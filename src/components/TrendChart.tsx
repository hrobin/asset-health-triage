import { useId } from 'react'
import type { Metric, Severity } from '../types/action'
import { scaleFor } from '../lib/chart'
import { formatDateTime, formatDay, formatValue, isOutOfRange, summarizeTrend, thresholdCrossings } from '../lib/format'
import { useElementWidth } from '../hooks/useElementWidth'
import { ThresholdMarker } from './ThresholdMarker'

const MARGIN = { top: 24, right: 16, bottom: 40, left: 44 }
/** Minimum room per date label on the x axis, in px. */
const MIN_LABEL_SPACING = 56

/** All chart text: caption style (12/16, regular), secondary color, tabular figures. */
const LABEL = 'text-caption fill-text-secondary tabular-nums'

interface TrendChartProps {
  metric: Metric
  /** Colors the threshold-crossing markers. Omit for series with no threshold. */
  severity?: Severity
  /** Visible title. Default "<metric>, last N days". */
  title?: string
  headingLevel?: 2 | 3 | 4
  height?: number
}

/**
 * Line chart with title, labeled axes and units. Drawn at the container's
 * real width, so 12px labels render at 12px. Series are told apart by line
 * style, markers and direct labels, not color. Text summary always visible;
 * data table in a disclosure. No border: the parent card or section frames it.
 */
export function TrendChart({ metric, severity, title, headingLevel = 3, height: HEIGHT = 240 }: TrendChartProps) {
  const Heading = `h${headingLevel}` as const
  const headingId = useId()
  const summaryId = useId()
  const [frameRef, width] = useElementWidth<HTMLDivElement>(640)
  const box = { width, height: HEIGHT, ...MARGIN }
  const { x, y, ticks, decimals: tickDecimals, innerW } = scaleFor(metric, box)
  const { readings, unit, decimals } = metric
  const v = (n: number) => formatValue(n, unit, decimals)
  const crossings = new Set(thresholdCrossings(metric))
  const points = readings.map((r, i) => `${x(i)},${y(r.value)}`).join(' ')
  const threshold = metric.threshold
  const tyThreshold = threshold === undefined ? 0 : y(threshold)
  const right = width - MARGIN.right
  const bottom = HEIGHT - MARGIN.bottom
  // Label every Nth day, counted back from the latest, so labels never collide.
  const stride = Math.max(1, Math.ceil(readings.length / Math.max(1, Math.floor(innerW / MIN_LABEL_SPACING))))

  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-3">
      <Heading id={headingId} className="text-body-strong">
        {title ?? `${metric.name}, last ${readings.length} days`}
      </Heading>

      <div ref={frameRef}>
        <svg
          width={width}
          height={HEIGHT}
          viewBox={`0 0 ${width} ${HEIGHT}`}
          role="img"
          aria-labelledby={headingId}
          aria-describedby={summaryId}
          className="block"
        >
          {/* Y axis: title, round ticks and decorative gridlines */}
          <text x={MARGIN.left} y={12} className={LABEL}>
            {metric.name} ({unit})
          </text>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={MARGIN.left} x2={right} y1={y(t)} y2={y(t)} stroke="var(--color-border)" />
              <text x={MARGIN.left - 8} y={y(t) + 4} textAnchor="end" className={LABEL}>
                {t.toFixed(tickDecimals)}
              </text>
            </g>
          ))}

          {/* X axis */}
          <line x1={MARGIN.left} x2={right} y1={bottom} y2={bottom} stroke="var(--color-text-secondary)" />
          {readings.map((r, i) =>
            (readings.length - 1 - i) % stride === 0 ? (
              <text key={i} x={x(i)} y={bottom + 16} textAnchor="middle" className={LABEL}>
                {formatDay(r.takenAt)}
              </text>
            ) : null,
          )}
          <text x={right} y={HEIGHT - 4} textAnchor="end" className={LABEL}>
            {metric.axisLabel ?? 'Date (daily reading, 06:00)'}
          </text>

          {/* Threshold: dashed, directly labeled, with a halo so it stays readable over gridlines */}
          {threshold !== undefined && (
            <>
              <line
                x1={MARGIN.left}
                x2={right}
                y1={tyThreshold}
                y2={tyThreshold}
                stroke="var(--color-text-secondary)"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <text
                x={MARGIN.left + 6}
                y={metric.direction === 'above' ? tyThreshold - 6 : tyThreshold + 16}
                stroke="var(--color-surface)"
                strokeWidth="4"
                paintOrder="stroke"
                className={LABEL}
              >
                Threshold {v(threshold)}
              </text>
            </>
          )}

          {/* Readings: solid neutral line with point markers */}
          <polyline
            points={points}
            fill="none"
            stroke="var(--color-text-secondary)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {readings.map((r, i) =>
            crossings.has(r) && severity ? (
              <ThresholdMarker key={i} severity={severity} x={x(i)} y={y(r.value)} size={14} />
            ) : (
              <circle
                key={i}
                cx={x(i)}
                cy={y(r.value)}
                r="3"
                fill="var(--color-surface)"
                stroke="var(--color-text-secondary)"
                strokeWidth="1.5"
              />
            ),
          )}
        </svg>
      </div>

      <p id={summaryId} className="text-body text-text-secondary">
        {summarizeTrend(metric)}
      </p>

      <details>
        <summary className="inline-flex h-6 cursor-pointer items-center text-body-strong text-accent">
          Show data table
        </summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-caption">
            <caption className="sr-only">{metric.name} readings, oldest first</caption>
            <thead className="text-text-secondary">
              <tr className="border-b border-border">
                <th scope="col" className="py-1 pr-4 text-caption-strong">
                  Taken
                </th>
                <th scope="col" className="py-1 pr-4 text-caption-strong">
                  {metric.name} ({unit})
                </th>
                {threshold !== undefined && (
                  <th scope="col" className="py-1 text-caption-strong">
                    Threshold {v(threshold)}
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {readings.map((r) => (
                <tr key={r.takenAt.getTime()} className="border-b border-border">
                  <td className="py-1 pr-4">{formatDateTime(r.takenAt)}</td>
                  <td className="py-1 pr-4">{v(r.value)}</td>
                  {threshold !== undefined && (
                    <td className="py-1">
                      {isOutOfRange(metric, r.value) ? (metric.direction === 'below' ? 'Below' : 'Above') : 'Within'}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  )
}
