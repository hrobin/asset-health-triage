import type { Severity } from '../types/action'
import { SEVERITY } from '../lib/severity'
import { SEVERITY_SHAPE } from './SeverityIcon'

/**
 * The one place a severity color appears in a chart: where the value crosses
 * the threshold. Severity fill, outlined in the severity text token (3:1).
 */
export function ThresholdMarker({ severity, x, y, size }: { severity: Severity; x: number; y: number; size: number }) {
  const s = size / 16
  return (
    <path
      d={SEVERITY_SHAPE[severity]}
      transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`}
      fill={SEVERITY[severity].markerFill}
      stroke={SEVERITY[severity].markerStroke}
      strokeWidth={1.5 / s}
      strokeLinejoin="round"
    />
  )
}
