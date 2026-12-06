import { useId } from 'react'
import type { AiSuggestion as AiSuggestionData } from '../types/risk'
import { DECISION_LABEL, formatConfidence, isLowConfidence } from '../lib/format'
import { SparkleIcon } from './SparkleIcon'
import { VisuallyHidden } from './ui/VisuallyHidden'

/**
 * AI-generated content, labeled "Suggested" and shown in violet (used for
 * nothing else). Order follows VOICE.md: recommendation, confidence, reason.
 * Screen readers hear "AI suggestion, 91% confidence" first.
 * Nested card: Fluent 2 medium card, 12px padding and gap.
 */
export function AiSuggestion({ suggestion, headingLevel = 3 }: { suggestion: AiSuggestionData; headingLevel?: 2 | 3 | 4 }) {
  const headingId = useId()
  const { recommendation, nextStep, confidence, reason } = suggestion
  const low = isLowConfidence(confidence)
  const Heading = `h${headingLevel}` as const

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3 rounded-md border border-ai-fill bg-ai-bg p-3">
      <Heading id={headingId} className="flex items-center gap-1 text-caption-strong text-ai-text">
        <SparkleIcon />
        <span aria-hidden="true">Suggested</span>
        <VisuallyHidden>AI suggestion, {formatConfidence(confidence)}</VisuallyHidden>
      </Heading>

      <div className="flex flex-col gap-2">
        <p className="text-body text-text-primary">
          <span className="text-body-strong">{DECISION_LABEL[recommendation]}.</span> {nextStep}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <span aria-hidden="true" className="h-1 w-24 overflow-hidden rounded-sm bg-border">
            <span className="block h-full bg-ai-fill" style={{ width: `${confidence}%` }} />
          </span>
          <p className={`text-text-primary tabular-nums ${low ? 'text-body-strong' : 'text-body'}`}>
            {formatConfidence(confidence)}
            {low && '. Review sensor data before acting.'}
          </p>
        </div>

        <p className="text-body text-text-secondary">{reason}</p>
      </div>
    </section>
  )
}
