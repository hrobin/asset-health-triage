import type { Severity } from '../types/risk'
import { SEVERITY } from '../lib/severity'
import { SeverityIcon } from './SeverityIcon'
import { VisuallyHidden } from './ui/VisuallyHidden'

/**
 * Icon + label + color. Same size and shape for every level; only the icon,
 * label and color change. Announced as e.g. "Critical severity".
 */
export function SeverityBadge({ severity }: { severity: Severity }) {
  const s = SEVERITY[severity]
  return (
    <span
      className={`inline-flex h-6 w-22 shrink-0 items-center gap-1 rounded-sm px-2 text-xs font-semibold ${s.badgeClass}`}
    >
      <SeverityIcon severity={severity} />
      {s.label}
      <VisuallyHidden> severity</VisuallyHidden>
    </span>
  )
}
