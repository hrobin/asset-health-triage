import type { Severity } from '../types/risk'
import { SEVERITY } from '../lib/severity'

/** Outline of each severity shape in a 16×16 box. Shared with chart markers. */
// eslint-disable-next-line react/only-export-components
export const SEVERITY_SHAPE: Record<Severity, string> = {
  critical: 'M5 1h6l4 4v6l-4 4H5l-4-4V5z', // octagon
  high: 'M8 1.5 15.2 14.25H.8z', // triangle
  medium: 'M8 1 15 8 8 15 1 8z', // diamond
  low: 'M8 1.75a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 1 0 0-12.5z', // circle
}

/**
 * Decorative: severity is always also given as a text label.
 * Drawn in the severity text token so it meets 3:1 on white and on the badge.
 */
export function SeverityIcon({ severity, className = '' }: { severity: Severity; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      className={`size-4 shrink-0 ${SEVERITY[severity].iconClass} ${className}`}
    >
      {severity === 'low' ? (
        <>
          <path d={SEVERITY_SHAPE.low} fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="5.25" r="1" fill="currentColor" />
          <rect x="7.25" y="7" width="1.5" height="4.5" rx="0.75" fill="currentColor" />
        </>
      ) : (
        <>
          <path d={SEVERITY_SHAPE[severity]} fill="currentColor" />
          {severity !== 'medium' && (
            <g fill="var(--color-white)">
              <rect x="7.1" y={severity === 'high' ? 5.75 : 4} width="1.8" height="4.75" rx="0.9" />
              <circle cx="8" cy={severity === 'high' ? 12 : 11.75} r="1" />
            </g>
          )}
        </>
      )}
    </svg>
  )
}
