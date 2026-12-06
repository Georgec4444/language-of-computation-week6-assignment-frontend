import { apiRequest } from './client'

// GET /api/health, as described in docs/openapi-473c12f.json.
// 200: { status: 'ok', database: 'ok', initialized: true, books, as_of }
// 503: ErrorResponse with code database_unavailable or database_not_initialized.
export function getHealth(options) {
  return apiRequest('/api/health', { timeoutMs: 5000, ...options })
}
