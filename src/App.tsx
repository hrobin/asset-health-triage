import { useEffect, useState } from 'react'
import { LiveRegionProvider } from './components/ui/LiveRegion'
import { SkipLink } from './components/ui/SkipLink'
import { Gallery } from './dev/Gallery'
import { TriageScreen } from './screens/TriageScreen'

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function App() {
  const hash = useHash()
  return (
    <LiveRegionProvider>
      <SkipLink />
      {hash === '#gallery' ? (
        <Gallery />
      ) : (
        <TriageScreen />
      )}
    </LiveRegionProvider>
  )
}

export default App
