import { useCallback, useRef, useState, type KeyboardEvent } from 'react'

/**
 * Roving tabindex for a vertical list: only one item is in the tab order.
 * ↑/↓ move between items, Home/End jump to the first/last item.
 */
export function useRovingFocus<T extends HTMLElement>(ids: string[], preferredId: string | null) {
  const [activeId, setActiveId] = useState<string | null>(preferredId)
  const elements = useRef(new Map<string, T>())

  // Fall back if the active item left the list (e.g. after a decision).
  const current =
    activeId && ids.includes(activeId) ? activeId : preferredId && ids.includes(preferredId) ? preferredId : (ids[0] ?? null)

  const focusItem = useCallback((id: string) => {
    setActiveId(id)
    const el = elements.current.get(id)
    if (el && el.isConnected) el.focus()
    // Not rendered yet (e.g. a reopened risk): focus once it is.
    else requestAnimationFrame(() => elements.current.get(id)?.focus())
  }, [])

  const onKeyDown = (event: KeyboardEvent) => {
    if (ids.length === 0) return
    const index = current ? ids.indexOf(current) : -1
    const targets: Record<string, string | undefined> = {
      ArrowDown: ids[Math.min(index + 1, ids.length - 1)],
      ArrowUp: ids[Math.max(index - 1, 0)],
      Home: ids[0],
      End: ids[ids.length - 1],
    }
    const next = targets[event.key]
    if (!next) return
    event.preventDefault()
    focusItem(next)
  }

  const itemProps = (id: string) => ({
    ref: (el: T | null) => {
      if (el) elements.current.set(id, el)
      else elements.current.delete(id)
    },
    tabIndex: id === current ? 0 : -1,
    onFocus: () => setActiveId(id),
  })

  return { activeId: current, focusItem, onKeyDown, itemProps }
}
