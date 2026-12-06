import type { Severity } from '../types/action'
import { SEVERITY } from '../lib/severity'
import { SeverityIcon } from './SeverityIcon'
import { VisuallyHidden } from './ui/VisuallyHidden'

/**
 * Icon + label + color, always one unit. Announced as e.g. "Critical severity".
 * - default: badge with the severity background, same size for every level. Detail views.
 * - inline: Carbon shape indicator. 12px shape, caption-strong label in the
 *   severity text token, no background. List-row secondary lines.
 */
export function SeverityBadge({ severity, variant = 'default' }: { severity: Severity; variant?: 'default' | 'inline' }) {
  const s = SEVERITY[severity]
  if (variant === 'inline') {
    return (
      <span className={`inline-flex shrink-0 items-center gap-1 text-caption-strong ${s.iconClass}`}>
        <SeverityIcon severity={severity} small />
        {s.label}
        <VisuallyHidden> severity</VisuallyHidden>
      </span>
    )
  }
  return (
    <span
      className={`inline-flex h-6 w-22 shrink-0 items-center gap-1 rounded-sm px-2 text-caption-strong ${s.badgeClass}`}
    >
      <SeverityIcon severity={severity} />
      {s.label}
      <VisuallyHidden> severity</VisuallyHidden>
    </span>
  )
}
