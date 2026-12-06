import type { AiSuggestion } from '../types/risk'
import { DECISION_LABEL, formatConfidence } from '../lib/format'
import { SparkleIcon } from './SparkleIcon'
import { VisuallyHidden } from './ui/VisuallyHidden'

/**
 * Compact size of the AI suggestion pattern, for list rows and cards: a violet
 * sparkle with regular-weight caption text in the primary text color, no
 * container. Same order (recommendation, then confidence) as the full block.
 * Low confidence stays in words: "Low confidence (54%)".
 *
 * `showLabel` keeps the visible word "Suggested" (VOICE.md: AI output is always
 * labeled "Suggested"). With it off, the label must be given once for the whole
 * list instead (Carbon's "broad" AI label). Screen readers always hear
 * "AI suggestion: Accept · 91% confidence".
 */
export function AiSuggestionInline({
  suggestion,
  showLabel = true,
  className = 'text-caption text-text-primary',
}: {
  suggestion: AiSuggestion
  showLabel?: boolean
  className?: string
}) {
  return (
    <span className={`inline-flex items-center gap-1 tabular-nums ${className}`}>
      <SparkleIcon className="text-ai-text" />
      <VisuallyHidden>AI suggestion: </VisuallyHidden>
      <span>
        {showLabel && <span aria-hidden="true">Suggested: </span>}
        {DECISION_LABEL[suggestion.recommendation]} · {formatConfidence(suggestion.confidence)}
      </span>
    </span>
  )
}
