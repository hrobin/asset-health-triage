import { useState, type ReactNode } from 'react'
import { RiskQueue } from '../components/RiskQueue'
import { DecisionPanel } from '../components/DecisionPanel'
import { compareRisks } from '../lib/severity'
import { Button } from '../components/ui/Button'
import { SeverityBadge } from '../components/SeverityBadge'
import { SeverityIndicator } from '../components/SeverityIndicator'
import { SEVERITIES } from '../lib/severity'
import { AiSuggestion } from '../components/AiSuggestion'
import { SAMPLE_RISKS } from '../data/risks'
import { DetailHeaderVariants } from './DetailHeaderVariants'
import { QueueRowVariants } from './QueueRowVariants'
import { AiSuggestionInline } from '../components/AiSuggestionInline'

/** Minimal review page: every component in its main states. Open at #gallery. */
export function Gallery() {
  return (
    <main id="main" className="flex flex-col gap-8 p-6">
      <h1 className="mx-auto w-full max-w-3xl text-title">Component gallery</h1>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-subtitle">AI suggestion: one pattern, two sizes</h2>
          <p className="text-caption text-text-secondary">
            Same violet sparkle and the same order (recommendation, then confidence) at both sizes. The compact size
            is regular caption text with no container; the full size adds the reason.
          </p>
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <h3 className="text-body-strong">Compact (list rows, cards)</h3>
            <div className="flex flex-col items-start gap-2 rounded-md border border-border bg-surface p-4">
              {[SAMPLE_RISKS[0], SAMPLE_RISKS[2], SAMPLE_RISKS[3]].map((r) => (
                <AiSuggestionInline key={r.id} suggestion={r.suggestion} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h3 className="text-body-strong">Full (detail pane, unchanged)</h3>
            <AiSuggestion suggestion={SAMPLE_RISKS[2].suggestion} />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-subtitle">Queue rows: stacked</h2>
          <p className="text-caption text-text-secondary">
            Name first, severity second. Every line starts at the same left edge, so severity icons and AI sparkles
            line up in straight lanes without a separate column. Rows are static previews.
          </p>
        </div>
        <QueueRowVariants risks={SORTED} />
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-subtitle">Risk detail card: Carbon structure, Fluent type</h2>
          <p className="text-caption text-text-secondary">
            Order: name, severity, issue, AI suggestion, time flagged. Carbon ProductiveCard anatomy: title (asset,
            then severity) → description (issue) → body (AI suggestion, time flagged) → actions; the label slot is
            unused because it sits above the title. Severity is a Carbon icon indicator. Type and spacing are Fluent 2.
            Shown with a normal and a low-confidence risk. Buttons are a static preview.
          </p>
        </div>
        <DetailHeaderVariants risks={[SAMPLE_RISKS[0], SAMPLE_RISKS[3]]} />
      </section>

      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <Section title="Severity: current badge vs. Carbon icon indicator">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {SEVERITIES.map((s) => (
                <SeverityBadge key={s} severity={s} />
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {SEVERITIES.map((s) => (
                <SeverityIndicator key={s} severity={s} />
              ))}
            </div>
          </div>
        </Section>
        <Section title="AI suggestion: normal and low confidence">
          <div className="flex flex-col gap-4">
            <AiSuggestion suggestion={SAMPLE_RISKS[0].suggestion} />
            <AiSuggestion suggestion={SAMPLE_RISKS[3].suggestion} />
          </div>
        </Section>
        <Section title="Risk queue (keyboard: Tab in, ↑ ↓ Home End, Enter)">
          <QueueDemo />
        </Section>
        <Section title="Risk queue: empty">
          <RiskQueue risks={[]} selectedId={null} onOpen={() => {}} />
        </Section>
        <Section title="Decision panel (try Reject with no reason)">
          <DecisionDemo />
        </Section>
        <Section title="Buttons">
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Accept</Button>
            <Button>Reject</Button>
            <Button>Escalate</Button>
            <Button variant="ghost">View history</Button>
          </div>
        </Section>
      </div>
    </main>
  )
}

const SORTED = [...SAMPLE_RISKS].sort(compareRisks)

function QueueDemo() {
  const [selectedId, setSelectedId] = useState<string | null>(SORTED[0].id)
  return <RiskQueue risks={SORTED} selectedId={selectedId} onOpen={setSelectedId} />
}

function DecisionDemo() {
  const [last, setLast] = useState('No decision yet.')
  return (
    <div className="flex flex-col gap-3">
      <DecisionPanel
        assetName="Transformer T-114"
        onDecide={(kind, reason) => setLast(`Decided: ${kind}${reason ? `, reason: ${reason}` : ''}`)}
      />
      <p className="text-caption text-text-secondary">{last}</p>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-subtitle">{title}</h2>
      <div className="rounded-md border border-border bg-surface p-4">{children}</div>
    </section>
  )
}
