import { apiRequest } from './client'

// The read operations used by the four pages, exactly as described in
// docs/openapi-473c12f.json. Nothing here sends a change to the backend:
// add, edit, delete, checkout, and return arrive in stage 3.

// GET /api/dashboard -> { as_of, books: {titles, copies, available_copies},
//   members: {total, active, suspended},
//   loans: {all, active, on_loan, due_soon, overdue, returned} }
export function getDashboard(options) {
  return apiRequest('/api/dashboard', options)
}

// GET /api/books -> { page, page_size, total, total_pages, items: BookListItem[] }
// query: q, year, available, sort, order, page, page_size (1 to 100)
export function listBooks(query, options) {
  return apiRequest('/api/books', { ...options, query })
}

// GET /api/members -> { page, page_size, total, total_pages, as_of, items: Member[] }
// query: q, status ('active' | 'suspended'), sort, order, page, page_size
export function listMembers(query, options) {
  return apiRequest('/api/members', { ...options, query })
}

// GET /api/loans -> { page, page_size, total, total_pages, as_of, counts, items: Loan[] }
// query: status ('all' | 'active' | 'on_loan' | 'due_soon' | 'overdue' | 'returned'),
//   q, member_id, book_id, sort, order, page, page_size
// counts follow q, member_id, and book_id, but not status or paging.
export function listLoans(query, options) {
  return apiRequest('/api/loans', { ...options, query })
}
