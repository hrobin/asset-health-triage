import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

type Announce = (message: string) => void

const AnnounceContext = createContext<Announce>(() => {})

/** Polite live region for status changes (accepted, rejected, escalated). */
export function LiveRegionProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')
  const timer = useRef<number | undefined>(undefined)

  const announce = useCallback<Announce>((next) => {
    // Clear first so the same message is announced again if repeated.
    setMessage('')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(next), 50)
  }, [])

  return (
    <AnnounceContext.Provider value={announce}>
      {children}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {message}
      </div>
    </AnnounceContext.Provider>
  )
}

// eslint-disable-next-line react/only-export-components
export function useAnnounce(): Announce {
  return useContext(AnnounceContext)
}
