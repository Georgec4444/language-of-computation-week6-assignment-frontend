import { useEffect, useState } from 'react'
import { getHealth } from '../api/health'

const RECHECK_MS = 30000

// Asks the health check once and describes the answer. Resolves to null when
// the request was cancelled because a newer check replaced it.
async function readHealth(signal) {
  try {
    const health = await getHealth({ signal })
    if (health?.status === 'ok') return { state: 'connected', health, error: null }
    return { state: 'unavailable', health: null, error: { message: 'The library server is not ready yet.' } }
  } catch (error) {
    if (error?.name === 'AbortError') return null
    return { state: 'unavailable', health: null, error }
  }
}

// Pages dispatch this event after adding or deleting a record, so the
// indicator's book count is checked again at once instead of up to 30 s later.
export const LIBRARY_CHANGED = 'library-data-changed'

// Asks the backend's health check when the app opens, every 30 seconds,
// whenever the window regains focus or the network comes back, and after
// the catalog changes.
//
// state: 'checking' (no answer yet), 'connected', or 'unavailable'.
// health: the last successful answer. error: the last failure (an ApiError).
export function useBackendHealth() {
  const [result, setResult] = useState({ state: 'checking', health: null, error: null })

  useEffect(() => {
    let controller = null
    const check = () => {
      controller?.abort()
      controller = new AbortController()
      readHealth(controller.signal).then((next) => {
        if (next) setResult(next)
      })
    }

    check()
    const timer = setInterval(check, RECHECK_MS)
    window.addEventListener('focus', check)
    window.addEventListener('online', check)
    window.addEventListener(LIBRARY_CHANGED, check)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', check)
      window.removeEventListener('online', check)
      window.removeEventListener(LIBRARY_CHANGED, check)
      controller?.abort()
    }
  }, [])

  return result
}
