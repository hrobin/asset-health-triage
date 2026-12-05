import type { ReactNode } from 'react'
import { Button } from '../components/ui/Button'
import { SeverityBadge } from '../components/SeverityBadge'
import { SEVERITIES } from '../lib/severity'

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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="rounded-md border border-border bg-surface p-4">{children}</div>
    </section>
  )
}
