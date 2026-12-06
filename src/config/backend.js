// Whether the interface may send changes (add, edit, delete, checkout,
// return) to the backend.
//
// The connection itself is no longer a setting: the indicator in the top bar
// asks the backend's real health check (src/hooks/useBackendHealth.js).
// Sending changes is switched on operation by operation in stage 3 of
// INTEGRATION_PLAN.md. Until then every such action stays visibly switched
// off, with the reason below.

export const SAVING_ENABLED = false

export const DISABLED_REASON = 'Not available yet: saving changes to the backend is still being built'
