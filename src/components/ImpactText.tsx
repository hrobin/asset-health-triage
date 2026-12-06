import type { Impact } from '../types/action'
import { IMPACT_LABEL } from '../lib/urgency'

/** "High impact · Mercy Hospital, no backup": level in text-primary, detail in text-secondary. */
export function ImpactText({ impact, className = '' }: { impact: Impact; className?: string }) {
  return (
    <span className={`min-w-0 text-text-secondary ${className}`}>
      <span className="text-text-primary">{IMPACT_LABEL[impact.level]}</span> · {impact.detail}
    </span>
  )
}
