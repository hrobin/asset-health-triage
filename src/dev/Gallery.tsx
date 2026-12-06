import { useState, type ReactNode } from 'react'
import { SAMPLE_ACTIONS } from '../data/actions'
import { compareActions } from '../lib/urgency'
import { SEVERITIES } from '../lib/severity'
import { ActionList } from '../components/ActionList'
import { DetailPane } from '../components/DetailPane'
import { SeverityBadge } from '../components/SeverityBadge'
import { Button } from '../components/ui/Button'
import { Tag } from '../components/ui/Tag'

const SORTED = [...SAMPLE_ACTIONS].sort(compareActions)

/** Minimal review page: every component in its main states. Open at #gallery. */
export function Gallery() {
  return (
    <main id="main" className="mx-auto flex max-w-5xl flex-col gap-8 p-8">
      <h1 className="text-title">Component gallery</h1>

      <Section title="Severity badge: Default (detail views) and Inline (list rows)">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {SEVERITIES.map((s) => (
              <SeverityBadge key={s} severity={s} />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {SEVERITIES.map((s) => (
              <SeverityBadge key={s} severity={s} variant="inline" />
            ))}
          </div>
        </div>
      </Section>

      <Section title="Tag: neutral and AI (no tag means a standard procedure)">
        <div className="flex flex-wrap gap-2">
          <Tag>AI followed</Tag>
          <Tag>AI overridden</Tag>
          <Tag variant="ai" />
        </div>
      </Section>

      <Section title="Action list (keyboard: Tab in, ↑ ↓ Home End, Enter)">
        <ListDemo />
      </Section>

      <Section title="Action list: empty">
        <ActionList actions={[]} selectedId={null} onOpen={() => {}} title="Actions (empty example)" />
      </Section>

      <Section title="Detail pane: standard action (try Reject with no reason)">
        <PaneDemo index={0} />
      </Section>

      <Section title="Detail pane: AI-suggested action, low confidence">
        <PaneDemo index={SORTED.length - 1} />
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-2">
          <Button variant="primary">Accept</Button>
          <Button>Reject</Button>
          <Button variant="ghost">Escalate</Button>
        </div>
      </Section>
    </main>
  )
}

function ListDemo() {
  const [selectedId, setSelectedId] = useState<string | null>(SORTED[0].id)
  return <ActionList actions={SORTED} selectedId={selectedId} onOpen={setSelectedId} />
}

function PaneDemo({ index }: { index: number }) {
  const [last, setLast] = useState('No decision yet.')
  return (
    <div className="flex flex-col gap-3">
      <DetailPane
        action={SORTED[index]}
        position={index + 1}
        total={SORTED.length}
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
