import type { Severity } from '../types/action'
import { SEVERITY } from '../lib/severity'

/**
 * Silhouette of each severity shape in a 16×16 box (DESIGN.md): octagon,
 * triangle, triangle, circle. Shared with chart markers.
 */
// eslint-disable-next-line react/only-export-components
export const SEVERITY_SHAPE: Record<Severity, string> = {
  critical: 'M5 1h6l4 4v6l-4 4H5l-4-4V5z', // octagon
  high: 'M8 1.5 15.2 14.25H.8z', // triangle
  medium: 'M8 1.5 15.2 14.25H.8z', // triangle (drawn outlined in the icon)
  low: 'M8 1.75a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 1 0 0-12.5z', // circle
}

/** Medium's triangle, inset so a 1.5px outline stays inside the 16px box. */
const MEDIUM_OUTLINE = 'M8 2.6 14.4 13.65H1.6z'

/**
 * Severity icons (DESIGN.md): critical = filled octagon with "!", high = filled
 * triangle with "!", medium = outlined triangle with "!", low = outlined circle
 * with "i". Always drawn in the severity text token, and always shown with its
 * label as one unit (see SeverityBadge): never a severity icon alone.
 */
export function SeverityIcon({ severity, small = false }: { severity: Severity; small?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      className={`${small ? 'size-3' : 'size-4'} shrink-0 ${SEVERITY[severity].iconClass}`}
    >
      {severity === 'low' && (
        <>
          <path d={SEVERITY_SHAPE.low} fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="5.25" r="1" fill="currentColor" />
          <rect x="7.25" y="7" width="1.5" height="4.5" rx="0.75" fill="currentColor" />
        </>
      )}
      {severity === 'medium' && (
        <>
          <path d={MEDIUM_OUTLINE} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="7.25" y="6" width="1.5" height="3.75" rx="0.75" fill="currentColor" />
          <circle cx="8" cy="11.4" r="0.9" fill="currentColor" />
        </>
      )}
      {(severity === 'critical' || severity === 'high') && (
        <>
          <path d={SEVERITY_SHAPE[severity]} fill="currentColor" />
          <g fill="var(--color-white)">
            <rect x="7.1" y={severity === 'high' ? 5.75 : 4} width="1.8" height="4.75" rx="0.9" />
            <circle cx="8" cy={severity === 'high' ? 12 : 11.75} r="1" />
          </g>
        </>
      )}
    </svg>
  )
}
