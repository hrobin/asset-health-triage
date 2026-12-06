import type { ReactNode } from 'react'
import { SparkleIcon } from '../SparkleIcon'
import { VisuallyHidden } from './VisuallyHidden'

/**
 * Small label for an item's source or status (DESIGN.md). No border.
 * - neutral: surface-sunken background, caption text-secondary (e.g. "AI followed").
 * - ai: AI-generated content only. ai-bg, 12px sparkle, caption ai-text. Default "Suggested".
 * No tag means a standard procedure, so there is no "Standard" tag.
 */
export function Tag({ variant = 'neutral', children }: { variant?: 'neutral' | 'ai'; children?: ReactNode }) {
  if (variant === 'ai') {
    return (
      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-sm bg-ai-bg px-1 py-0.5 text-caption text-ai-text">
        <SparkleIcon small />
        {children ?? 'Suggested'}
        <VisuallyHidden> by AI</VisuallyHidden>
      </span>
    )
  }
  return (
    <span className="inline-flex shrink-0 items-center rounded-sm bg-surface-sunken px-1 py-0.5 text-caption text-text-secondary">
      {children}
    </span>
  )
}
