// The one place the frontend talks to the library backend.
//
// Every request in src/api/ goes through apiRequest(), and every failure comes
// out as an ApiError with the backend's own error shape:
//   { status, code, message, details }
// (see docs/openapi-473c12f.json, schema ErrorResponse). A request that never
// reaches the backend becomes status 0 with code 'network_error', so pages
// handle "server unreachable" the same way as any other error.

const DEFAULT_BASE_URL = 'http://localhost:8000'

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, '')

const DEFAULT_TIMEOUT_MS = 10000

export const NETWORK_ERROR = 'network_error'
export const TIMEOUT_ERROR = 'timeout'

export class ApiError extends Error {
  constructor({ status, code, message, details = [] }) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

// Builds "?a=1&b=x" from an object, leaving out empty values, so that an
// empty search box sends no q at all.
function queryString(query) {
  if (!query) return ''
  const params = new URLSearchParams()
  for (const [name, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') continue
    params.set(name, String(value))
  }
  const text = params.toString()
  return text ? `?${text}` : ''
}

// Sends one request and returns the parsed JSON body (or null for 204).
//
// options.query becomes the query string. options.signal lets the caller
// cancel a request that a newer one has replaced; a cancelled request rejects
// with the browser's AbortError, which callers ignore. options.timeoutMs turns
// a request that hangs into an ApiError instead of a page that waits forever.
export async function apiRequest(path, { method = 'GET', query, body, signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const headers = { Accept: 'application/json' }
  let payload
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const controller = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)
  const forwardAbort = () => controller.abort()
  if (signal) {
    if (signal.aborted) controller.abort()
    else signal.addEventListener('abort', forwardAbort, { once: true })
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}${queryString(query)}`, { method, headers, body: payload, signal: controller.signal })
  } catch (err) {
    if (timedOut) {
      throw new ApiError({
        status: 0,
        code: TIMEOUT_ERROR,
        message: 'The library server took too long to answer. Try again.',
      })
    }
    if (err?.name === 'AbortError') throw err
    throw new ApiError({
      status: 0,
      code: NETWORK_ERROR,
      message: 'Cannot reach the library server. Check that the backend is running, then try again.',
    })
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', forwardAbort)
  }

  if (response.status === 204) return null

  let data = null
  const text = await response.text()
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
  }

  if (!response.ok) {
    const error = data?.error
    throw new ApiError({
      status: response.status,
      code: error?.code || 'http_error',
      message: error?.message || `The library server answered with an error (status ${response.status}).`,
      details: Array.isArray(error?.details) ? error.details : [],
    })
  }

  return data
}
