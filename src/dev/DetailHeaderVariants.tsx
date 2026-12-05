import type { Risk } from '../types/risk'
import { formatWhen } from '../lib/format'
import { SeverityIndicator } from '../components/SeverityIndicator'
import { AiSuggestionInline } from '../components/AiSuggestionInline'
import { Button } from '../components/ui/Button'

/**
 * Design exploration (gallery only): the risk detail card in Carbon's
 * ProductiveCard anatomy (title → description, body, actions; the optional
 * label slot sits above the title, so it's left empty because the name comes
 * first). Severity is a Carbon icon indicator. Type and spacing stay on Fluent 2.
 * Required order: 1 name, 2 severity, 3 issue, 4 AI suggestion, 5 time flagged.
 * Treatment B, the chosen direction.
 */

function Flagged({ risk, className }: { risk: Risk; className: string }) {
  return (
    <p className={`tabular-nums ${className}`}>
      Flagged <time dateTime={risk.flaggedAt.toISOString()}>{formatWhen(risk.flaggedAt)}</time>
    </p>
  )
}

/** Static preview of the decision actions (Carbon: buttons placed at the bottom of the card). */
function Actions() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="primary">Accept</Button>
      <Button>Reject</Button>
      <Button>Escalate</Button>
    </div>
  )
}

/** B: name, location (gray) and severity share line 1; line 2 is only the issue; a divider sets off the actions. */
function TitleRow({ risk }: { risk: Risk }) {
  return (
    <article className="flex flex-col gap-3 rounded-md border border-border bg-surface p-4">
      <header className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h4 className="text-subtitle">{risk.assetName}</h4>
          <span className="text-body text-text-secondary">{risk.location}</span>
          <SeverityIndicator severity={risk.severity} />
        </div>
        <p className="text-body">{risk.issue}</p>
      </header>
      <div className="flex flex-col gap-1">
        <p>
          <AiSuggestionInline suggestion={risk.suggestion} />
        </p>
        <Flagged risk={risk} className="text-caption text-text-secondary" />
      </div>
      <div className="border-t border-border pt-3">
        <Actions />
      </div>
    </article>
  )
}

const VARIANT = {
  name: 'B. Title row',
  rationale:
    'Line 1 is the asset name with its location in gray, then severity; line 2 is only the issue. A divider sets off the actions.',
}

/** Gallery section: three treatments side by side, each with a normal and a low-confidence risk. */
export function DetailHeaderVariants({ risks }: { risks: Risk[] }) {
  return (
    <section aria-label={VARIANT.name} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-body-strong">{VARIANT.name}</h3>
        <p className="text-caption text-text-secondary">{VARIANT.rationale}</p>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {risks.map((risk) => (
          <TitleRow key={risk.id} risk={risk} />
        ))}
      </div>
    </section>
  )
}
