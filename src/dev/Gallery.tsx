import { useState, type ReactNode } from 'react'
import { RiskQueue } from '../components/RiskQueue'
import { DecisionPanel } from '../components/DecisionPanel'
import { compareRisks } from '../lib/severity'
import { Button } from '../components/ui/Button'
import { SeverityBadge } from '../components/SeverityBadge'
import { SEVERITIES } from '../lib/severity'
import { AiSuggestion } from '../components/AiSuggestion'
import { SAMPLE_RISKS } from '../data/risks'

/** Minimal review page: every component in its main states. Open at #gallery. */
export function Gallery() {
  return (
    <main id="main" className="mx-auto flex max-w-3xl flex-col gap-8 p-6">
      <h1 className="text-xl font-semibold">Component gallery</h1>
      <Section title="Severity badge">
        <div className="flex flex-wrap gap-2">
          {SEVERITIES.map((s) => (
            <SeverityBadge key={s} severity={s} />
          ))}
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
      <p className="text-xs text-text-secondary">{last}</p>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="rounded-md border border-border bg-surface p-4">{children}</div>
    </section>
  )
}
