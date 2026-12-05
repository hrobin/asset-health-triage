import type { MouseEvent } from 'react'

/**
 * First focusable element on the page. Moves focus to the target directly
 * (the app uses the URL hash for #gallery, so it doesn't change the hash).
 */
export function SkipLink({ targetId = 'main', children = 'Skip to main content' }: { targetId?: string; children?: string }) {
  const onClick = (event: MouseEvent) => {
    const target = document.getElementById(targetId)
    if (!target) return
    event.preventDefault()
    target.setAttribute('tabindex', '-1')
    target.focus()
  }

  return (
    <a
      href={`#${targetId}`}
      onClick={onClick}
      className="sr-only rounded-sm bg-surface px-4 py-2 text-sm font-medium text-accent focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10"
    >
      {children}
    </a>
  )
}
