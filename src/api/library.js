import { apiRequest } from './client'

// The operations the four pages use, exactly as described in
// docs/openapi-473c12f.json. Reads first; the two operations that change data
// (checkout and return, stage 3a) are at the end. Add, edit, and delete for
// books (stage 3c) come last.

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

// GET /api/members/{member_id} -> MemberDetail: the Member fields plus
// has_loan_history and deletable (false once the member has ever borrowed).
export function getMember(memberId, options) {
  return apiRequest(`/api/members/${encodeURIComponent(memberId)}`, options)
}

// POST /api/members with { first_name, last_name, email, phone? }. New members
// are active, and member_since is today. 201 -> MemberDetail.
// 409 email_taken (unique ignoring case); 422 with details per field.
export function addMember(fields, options) {
  return apiRequest('/api/members', { ...options, method: 'POST', body: fields })
}

// PATCH /api/members/{member_id} with any of first_name, last_name, email,
// phone (null removes it), status ('active' | 'suspended'). An empty body is
// refused with 422. 200 -> MemberDetail.
export function updateMember(memberId, changes, options) {
  return apiRequest(`/api/members/${encodeURIComponent(memberId)}`, { ...options, method: 'PATCH', body: changes })
}

// DELETE /api/members/{member_id} -> 204. Refused with 409
// member_has_loan_history once the member has ever borrowed; suspend instead.
export function removeMember(memberId, options) {
  return apiRequest(`/api/members/${encodeURIComponent(memberId)}`, { ...options, method: 'DELETE' })
}

// GET /api/books/{book_id} -> BookDetail: the list fields plus raw (imported
// books only), has_loan_history, editable_fields, and deletable.
//   imported (source 'csv'):      editable_fields [],                 deletable false
//   added, never lent:            all four fields editable,          deletable true
//   added, lent at least once:    ['publication_year'] only,         deletable false
export function getBook(bookId, options) {
  return apiRequest(`/api/books/${encodeURIComponent(bookId)}`, options)
}

// POST /api/books with { title, authors, isbn?, publication_year? }. The book
// gets an id from 1,000,000 up and one copy. 201 -> BookDetail.
// 409 isbn_taken; 422 with details per field (an invalid ISBN, year 0, ...).
export function addBook(fields, options) {
  return apiRequest('/api/books', { ...options, method: 'POST', body: fields })
}

// PATCH /api/books/{book_id} with fields from the book's editable_fields only.
// isbn: null removes the ISBN; publication_year: null means unknown.
// 409 imported_book_locked, book_identity_locked, isbn_taken; 422.
export function updateBook(bookId, changes, options) {
  return apiRequest(`/api/books/${encodeURIComponent(bookId)}`, { ...options, method: 'PATCH', body: changes })
}

// DELETE /api/books/{book_id} -> 204; the book's copies go with it.
// 409 imported_book_locked, book_has_loan_history.
export function deleteBook(bookId, options) {
  return apiRequest(`/api/books/${encodeURIComponent(bookId)}`, { ...options, method: 'DELETE' })
}
