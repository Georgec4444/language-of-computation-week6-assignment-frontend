import { useCallback, useEffect, useRef, useState } from 'react'

// Loads one thing from the backend and keeps track of it.
//
// load(signal) returns a promise. key is a string that changes whenever the
// request should change (for example the page number or the search words).
// When the key changes, the previous request is cancelled and a new one is
// sent; the previous answer stays available as `data` until the new one
// arrives, so a list does not disappear while its next page loads.
//
// Returns { data, error, loading, reload }.
export function useApiResource(load, key) {
  const loadRef = useRef(load)
  useEffect(() => {
    loadRef.current = load
  })

  const [reloadCount, setReloadCount] = useState(0)
  const requestId = `${key}#${reloadCount}`
  const [result, setResult] = useState({ id: null, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()
    loadRef.current(controller.signal).then(
      (data) => setResult({ id: requestId, data, error: null }),
      (error) => {
        if (error?.name === 'AbortError') return
        setResult((prev) => ({ id: requestId, data: prev.data, error }))
      },
    )
    return () => controller.abort()
  }, [requestId])

  const reload = useCallback(() => setReloadCount((n) => n + 1), [])
  const current = result.id === requestId
  return {
    data: result.data,
    error: current ? result.error : null,
    loading: !current,
    reload,
  }
}

// The value, but only after it has stopped changing for `delay` milliseconds.
// Used so that a search is sent when the typing pauses, not on every key.
export function useDebouncedValue(value, delay = 300) {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return settled
}

// Search text plus page number, where a new search always starts at page 1.
// The page is stored together with the search it belongs to, so no extra
// render is needed to reset it.
export function useSearchPaging(delay = 300) {
  const [query, setQuery] = useState('')
  const settledQuery = useDebouncedValue(query.trim(), delay)
  const [paging, setPaging] = useState({ query: '', page: 1 })
  const page = paging.query === settledQuery ? paging.page : 1
  const setPage = useCallback((next) => setPaging({ query: settledQuery, page: next }), [settledQuery])
  return { query, setQuery, settledQuery, page, setPage }
}
