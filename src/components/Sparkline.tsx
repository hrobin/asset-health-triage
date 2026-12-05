import type { Metric, Severity } from '../types/risk'
import { scaleFor } from '../lib/chart'
import { thresholdCrossings } from '../lib/format'
import { ThresholdMarker } from './ThresholdMarker'

const BOX = { width: 160, height: 48, top: 6, right: 6, bottom: 6, left: 6 }

/** Decorative trend; the trend chart next to it carries the text alternative. */
export function Sparkline({ metric, severity }: { metric: Metric; severity: Severity }) {
  const { x, y } = scaleFor(metric, BOX)
  const points = metric.readings.map((r, i) => `${x(i)},${y(r.value)}`).join(' ')
  const crossings = new Set(thresholdCrossings(metric))

  return (
    <svg viewBox={`0 0 ${BOX.width} ${BOX.height}`} aria-hidden="true" focusable="false" className="h-12 w-40 shrink-0">
      <line
        x1={BOX.left}
        x2={BOX.width - BOX.right}
        y1={y(metric.threshold)}
        y2={y(metric.threshold)}
        stroke="var(--color-text-secondary)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polyline points={points} fill="none" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinejoin="round" />
      {metric.readings.map((r, i) =>
        crossings.has(r) ? <ThresholdMarker key={i} severity={severity} x={x(i)} y={y(r.value)} size={10} /> : null,
      )}
    </svg>
  )
}
