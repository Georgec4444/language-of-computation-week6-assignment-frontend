import { API_BASE_URL } from '../api/client'
import { useBackendHealth } from '../hooks/useBackendHealth'

const numberFormat = new Intl.NumberFormat('en-US')

// The connection indicator in the top bar. It reflects the backend's real
// health check (GET /api/health), not a setting in the code.
function BackendStatus() {
  const { state, health, error } = useBackendHealth()

  let label
  let detail = null
  let title
  if (state === 'connected') {
    label = 'Backend connected'
    detail = `${numberFormat.format(health.books)} books`
    title = `Connected to the library backend at ${API_BASE_URL}. ${numberFormat.format(health.books)} books. Server date ${health.as_of}.`
  } else if (state === 'unavailable') {
    label = 'Backend unavailable'
    title = `${error?.message || 'Cannot reach the library server.'} (${API_BASE_URL})`
  } else {
    label = 'Checking backend…'
    title = `Checking the library backend at ${API_BASE_URL}`
  }

  return (
    <div className={`backend-status is-${state}`} role="status" title={title}>
      <span className="backend-status__dot" aria-hidden="true" />
      <span className="backend-status__label">{label}</span>
      {detail && <span className="backend-status__detail">· {detail}</span>}
    </div>
  )
}

export default BackendStatus
