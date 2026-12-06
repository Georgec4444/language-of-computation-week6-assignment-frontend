import { apiRequest } from './client'

// The operations the four pages use, exactly as described in
// docs/openapi-473c12f.json. Reads first; the two operations that change data
// (checkout and return, stage 3a) are at the end. Add, edit, and delete for
// books and members arrive in stages 3b and 3c.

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

// POST /api/loans with { book_id, member_id } only. The server sets the
// checkout date (today) and the due date (today + 14 days); sending either
// is refused with 422 (finding B8). 201 -> Loan.
// Refusals (409): member_not_active, loan_limit_reached,
// already_borrowing_book, no_copy_available. 404: book or member not found.
export function checkOutBook({ bookId, memberId }, options) {
  return apiRequest('/api/loans', { ...options, method: 'POST', body: { book_id: bookId, member_id: memberId } })
}

// POST /api/loans/{loan_id}/return, no body. 200 -> Loan with returned_on
// set to today. 409 loan_already_returned; 404 not found.
export function returnLoan(loanId, options) {
  return apiRequest(`/api/loans/${encodeURIComponent(loanId)}/return`, { ...options, method: 'POST' })
}
