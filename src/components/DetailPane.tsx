import { useId, type KeyboardEvent, type ReactNode, type Ref } from 'react'
import type { Action, DecisionKind, Metric } from '../types/action'
import {
  formatConfidence,
  formatDateTime,
  formatDay,
  formatValue,
  formatWhen,
  isLowConfidence,
  isOutOfRange,
  thresholdCrossings,
} from '../lib/format'
import { IMPACT_LABEL } from '../lib/urgency'
import { useDecision } from '../hooks/useDecision'
import { DecisionButtons, ReasonField } from './Decision'
import { SeverityBadge } from './SeverityBadge'
import { SparkleIcon } from './SparkleIcon'
import { TrendChart } from './TrendChart'
import { VisuallyHidden } from './ui/VisuallyHidden'

interface DetailPaneProps {
  action: Action
  /** 1-based place in the list, and the list length. */
  position: number
  total: number
  onDecide: (kind: DecisionKind, reason: string) => void
  /** Esc anywhere in the pane. */
  onEscape?: () => void
  headingRef?: Ref<HTMLHeadingElement>
}

const ORDINAL = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth']

/**
 * The selected action as a mini page (DESIGN.md "Detail pane"): no card, a
 * divider on its left edge, header with the decision buttons, then sections
 * separated by dividers. It adds what the row can't: why it ranks here, what
 * accepting does, the evidence, and the AI's view. Three text treatments only:
 * section headings, labels and values. Severity and AI keep their own colors.
 * Render with key={action.id} so the reason field resets per action.
 */
export function DetailPane({ action, position, total, onDecide, onEscape, headingRef }: DetailPaneProps) {
  const headingId = useId()
  const decision = useDecision(onDecide)
  const { metric, workOrder, ai } = action
  const last = metric.readings[metric.readings.length - 1]
  const place = ORDINAL[position - 1] ?? `number ${position}`

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && onEscape) {
      event.preventDefault()
      onEscape()
    }
  }

  return (
    <section
      aria-labelledby={headingId}
      onKeyDown={onKeyDown}
      className="flex min-w-0 flex-col border-t border-border p-6 lg:w-detail-pane lg:shrink-0 lg:border-t-0 lg:border-l"
    >
      <header className="flex flex-col gap-4 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 id={headingId} ref={headingRef} tabIndex={-1} className="text-subtitle">
              {action.title}
              <VisuallyHidden>, {action.assetId}</VisuallyHidden>
            </h2>
            <p className="text-caption text-text-secondary">
              <span className="asset-id">{action.assetName}</span> · {action.location}
            </p>
          </div>
          <DecisionButtons state={decision} label={`Decision for ${action.title}, ${action.assetId}`} />
        </div>
        <ReasonField state={decision} />
      </header>

      <Section title={position === 1 ? "Why it's first" : `Why it's ${place} of ${total}`}>
        <Pair label="Severity">
          <SeverityBadge severity={action.severity} />
        </Pair>
        <Pair label="Impact">
          {IMPACT_LABEL[action.impact.level]} · {action.impact.detail}
        </Pair>
        <Pair label="Ranking" wide>
          {action.rankReason}
        </Pair>
      </Section>

      <Section title="If you accept">
        <Pair label="Work order crew">{workOrder.crew}</Pair>
        <Pair label="Due">
          <time dateTime={workOrder.dueAt.toISOString()} className="tabular-nums">
            {formatDateTime(workOrder.dueAt)}
          </time>
        </Pair>
        <Pair label="Procedure" wide>
          {workOrder.procedure}
        </Pair>
      </Section>

      <Section
        title="Evidence"
        lead={<TrendChart metric={metric} severity={action.severity} headingLevel={4} height={200} />}
      >
        <ThresholdPair metric={metric} />
        <Pair label="Last sample">
          <span className="tabular-nums">
            {formatValue(last.value, metric.unit, metric.decimals)}, taken{' '}
            <time dateTime={last.takenAt.toISOString()}>{formatWhen(last.takenAt)}</time>
          </span>
        </Pair>
      </Section>

      {ai && (
        <Section
          title={
            <>
              <SparkleIcon className="text-ai-text" />
              AI view
              <VisuallyHidden>, AI-generated</VisuallyHidden>
            </>
          }
        >
          <Pair label="Likely cause" wide>
            {ai.likelyCause}
          </Pair>
          <Pair label="Confidence">
            <span className="tabular-nums">
              {formatConfidence(ai.confidence)}
              {isLowConfidence(ai.confidence) && '. Check the evidence before acting.'}
            </span>
          </Pair>
          <Pair label="Track record">{ai.trackRecord}</Pair>
        </Section>
      )}
    </section>
  )
}

/** A pane section: divider, heading, optional lead content (e.g. a chart), then label/value pairs. */
function Section({ title, lead, children }: { title: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-t border-border py-6 last:pb-0">
      <h3 className="flex items-center gap-1 text-body-strong text-text-primary">{title}</h3>
      {lead}
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3">{children}</dl>
    </div>
  )
}

/** Label (caption, text-secondary) above value (body, text-primary). */
function Pair({ label, wide = false, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1 ${wide ? 'col-span-2' : ''}`}>
      <dt className="text-caption text-text-secondary">{label}</dt>
      <dd className="text-body text-text-primary">{children}</dd>
    </div>
  )
}

/** "Above threshold since Dec 3", or when it was last out of range. */
function ThresholdPair({ metric }: { metric: Metric }) {
  if (metric.threshold === undefined) return null
  const side = metric.direction === 'below' ? 'Below' : 'Above'
  const crossings = thresholdCrossings(metric)
  const latest = crossings[crossings.length - 1]
  const last = metric.readings[metric.readings.length - 1]
  const threshold = formatValue(metric.threshold, metric.unit, metric.decimals)
  if (isOutOfRange(metric, last.value) && latest) {
    return (
      <Pair label={`${side} ${threshold} threshold since`}>
        <time dateTime={latest.takenAt.toISOString()}>{formatDay(latest.takenAt)}</time>
      </Pair>
    )
  }
  return (
    <Pair label={`Last ${side.toLowerCase()} ${threshold} threshold`}>
      {latest ? (
        <time dateTime={latest.takenAt.toISOString()}>{formatDay(latest.takenAt)}</time>
      ) : (
        `Not in the last ${metric.readings.length} days`
      )}
    </Pair>
  )
}
