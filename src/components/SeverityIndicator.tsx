import type { Severity } from '../types/risk'
import { SEVERITY } from '../lib/severity'
import { SeverityIcon } from './SeverityIcon'
import { VisuallyHidden } from './ui/VisuallyHidden'

/**
 * Severity as a Carbon icon indicator (carbondesignsystem.com/patterns/status-indicator-pattern):
 * a 16px icon (symbol + shape + color) placed before a descriptive text label,
 * paired with 14px type, with no filled background. Color lives only in the icon;
 * the label uses primary text. Announced as e.g. "Critical severity".
 */
export function SeverityIndicator({ severity }: { severity: Severity }) {
  return (
    <span className="inline-flex items-center gap-2 text-body-strong text-text-primary">
      <SeverityIcon severity={severity} />
      {SEVERITY[severity].label}
      <VisuallyHidden> severity</VisuallyHidden>
    </span>
  )
}
