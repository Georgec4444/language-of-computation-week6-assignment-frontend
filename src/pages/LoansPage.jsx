import { useEffect, useRef, useState } from 'react'
import { checkOutBook, listBooks, listLoans, listMembers, returnLoan } from '../api/library'
import ConfirmDialog from '../components/ConfirmDialog'
import DataTable from '../components/DataTable'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import FormPanel from '../components/FormPanel'
import Icon from '../components/Icon'
import LoadingIndicator from '../components/LoadingIndicator'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import RecordPicker from '../components/RecordPicker'
import SearchInput from '../components/SearchInput'
import StatusBadge from '../components/StatusBadge'
import { useApiResource, useSearchPaging } from '../hooks/useApiResource'
import { usePageTitle } from '../hooks/usePageTitle'
import { describeRange, formatDate } from '../utils/format'

const PAGE_SIZE = 25

// The four statuses the backend computes (docs/openapi-473c12f.json, Loan.status).
// The browser never works a status out for itself.
const STATUS = {
  on_loan: { label: 'On loan', tone: 'brand' },
  due_soon: { label: 'Due soon', tone: 'warning' },
  overdue: { label: 'Overdue', tone: 'danger' },
  returned: { label: 'Returned', tone: 'success' },
}

// Each tab is a value of the backend's `status` filter, and its count is the
// matching field of the response's `counts`, which follows the search text.
const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Checked out' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'returned', label: 'Returned' },
]

// The due date the server will set: today (the server's date, as_of) plus
// 14 days. Shown read-only; the request never contains a date (finding B8).
function dueDateFrom(asOf) {
  if (!asOf) return null
  const [y, m, d] = asOf.split('-').map(Number)
  const due = new Date(Date.UTC(y, m - 1, d + 14))
  return due.toISOString().slice(0, 10)
}

const searchAvailableBooks = (q, signal) =>
  q ? listBooks({ q, available: true, page_size: 10 }, { signal }) : Promise.resolve(null)
const searchActiveMembers = (q, signal) => listMembers({ q, status: 'active', page_size: 10 }, { signal })

const describeBook = (b) => ({
  title: b.title,
  detail: `${b.authors} · ${b.available_copies} of ${b.total_copies} available`,
})
const describeMember = (m) => ({
  title: m.full_name,
  detail: `${m.email} · ${m.active_loans} active ${m.active_loans === 1 ? 'loan' : 'loans'}`,
})

// Checkout sends only book_id and member_id (POST /api/loans). The book is
// found by searching the available books, the member by searching the active
// members. Every refusal is shown in the backend's own words, and the form
// keeps both choices so the reader can change one and try again.
function CheckoutForm({ asOf, onClose, onCheckedOut }) {
  const [book, setBook] = useState(null)
  const [member, setMember] = useState(null)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [busy, setBusy] = useState(false)
  const due = dueDateFrom(asOf)

  const choose = (field, setter) => (item) => {
    setter(item)
    setFieldErrors((e) => ({ ...e, [field]: undefined }))
    setFormError(null)
  }

  const submit = async () => {
    const errors = {}
    if (!book) errors.book = 'Choose a book.'
    if (!member) errors.member = 'Choose a member.'
    setFieldErrors(errors)
    setFormError(null)
    if (errors.book || errors.member) {
      document.getElementById(errors.book ? 'loan-book' : 'loan-member')?.focus()
      return false
    }
    setBusy(true)
    try {
      const loan = await checkOutBook({ bookId: book.book_id, memberId: member.member_id })
      onCheckedOut(loan)
      return true
    } catch (err) {
      // 422: place each message beside the field it names.
      const placed = {}
      for (const d of err.details ?? []) {
        if (d.field === 'book_id') placed.book = d.message
        else if (d.field === 'member_id') placed.member = d.message
      }
      if (placed.book || placed.member) setFieldErrors(placed)
      else setFormError(err.message)
      return false
    } finally {
      setBusy(false)
    }
  }

  return (
    <FormPanel
      title="New checkout"
      subtitle="Lend a book to a member."
      submitLabel="Check out book"
      busyLabel="Checking out…"
      canSave
      busy={busy}
      formError={formError}
      onSubmit={submit}
      onClose={onClose}
    >
      <RecordPicker
        id="loan-book"
        name="book_id"
        label="Book"
        noun="available book"
        placeholder="Search by title, author, year, or ISBN"
        hint="Only books with a copy on the shelf are listed."
        search={searchAvailableBooks}
        describe={describeBook}
        getKey={(b) => b.book_id}
        selected={book}
        onSelect={choose('book', setBook)}
        error={fieldErrors.book}
        disabled={busy}
      />
      <RecordPicker
        id="loan-member"
        name="member_id"
        label="Member"
        noun="active member"
        placeholder="Search by name or email"
        hint="Suspended members are not listed: they cannot borrow."
        search={searchActiveMembers}
        describe={describeMember}
        getKey={(m) => m.member_id}
        selected={member}
        onSelect={choose('member', setMember)}
        error={fieldErrors.member}
        disabled={busy}
      />
      <div className="field">
        <p className="field__label">Due date</p>
        <p className="field__static" id="loan-due-rule">
          {due ? `${formatDate(due)}: ` : ''}14 days after checkout. The library server sets it.
        </p>
      </div>
    </FormPanel>
  )
}

function LoansPage() {
  usePageTitle('Loans')
  const { query, setQuery, settledQuery } = useSearchPaging()
  const [filter, setFilter] = useState('all')
  // The page belongs to one search and one tab; changing either starts at page 1.
  const [paging, setPaging] = useState({ key: '', page: 1 })
  const pagingKey = `${settledQuery}|${filter}`
  const page = paging.key === pagingKey ? paging.page : 1
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  // The loan being returned (the confirmation is open while this is set).
  const [returning, setReturning] = useState(null)
  const [returnBusy, setReturnBusy] = useState(false)
  const [returnError, setReturnError] = useState(null)
  // The result of the last checkout or return, announced and shown above the list.
  const [outcome, setOutcome] = useState(null)
  const outcomeRef = useRef(null)
  // After a return the row's button is gone, so focus moves to the message.
  // This runs after the dialog has closed (the dialog, a child, closes in its
  // own effect first and hands focus back to the button that opened it).
  const [focusOutcome, setFocusOutcome] = useState(0)
  useEffect(() => {
    if (focusOutcome) outcomeRef.current?.focus()
  }, [focusOutcome])

  const params = { status: filter, q: settledQuery, page, page_size: PAGE_SIZE }
  const { data, error, loading, reload } = useApiResource(
    (signal) => listLoans(params, { signal }),
    JSON.stringify(params),
  )
  const loans = data?.items ?? []
  const counts = data?.counts

  const afterCheckout = (loan) => {
    setOutcome(`Checked out “${loan.book.title}” to ${loan.member.full_name}. Due ${formatDate(loan.due_on)}.`)
    reload()
  }

  const openReturn = (loan) => {
    setReturnError(null)
    setReturning(loan)
  }
  const cancelReturn = () => {
    setReturning(null)
    setReturnError(null)
  }
  const confirmReturn = async () => {
    setReturnBusy(true)
    setReturnError(null)
    try {
      const loan = await returnLoan(returning.loan_id)
      setReturning(null)
      setOutcome(`Returned “${loan.book.title}” from ${loan.member.full_name} on ${formatDate(loan.returned_on)}.`)
      setFocusOutcome((n) => n + 1)
      reload()
    } catch (err) {
      setReturnError(err.message)
      // Someone else may have returned it, or it may be gone: show the truth.
      if (err.status === 404 || err.status === 409) reload()
    } finally {
      setReturnBusy(false)
    }
  }

  const columns = [
    {
      key: 'book',
      header: 'Book',
      render: (l) => (
        <div className="cell-primary">
          <span className="cell-primary__title">{l.book.title}</span>
          <span className="cell-primary__sub">{l.member.full_name}</span>
        </div>
      ),
    },
    { key: 'checkedOut', header: 'Checked out', render: (l) => formatDate(l.checked_out_on) },
    {
      key: 'due',
      header: 'Due',
      render: (l) =>
        l.status === 'overdue' ? (
          // The note sits on its own line, so the Due column needs little width
          // and the table keeps room to spare in a phone held sideways
          // (finding B12). The hidden comma makes a screen reader pause.
          <span className="text-danger">
            {formatDate(l.due_on)}
            <span className="cell-note">
              <span className="visually-hidden">, </span>
              {l.days_overdue} {l.days_overdue === 1 ? 'day' : 'days'} overdue
            </span>
          </span>
        ) : (
          formatDate(l.due_on)
        ),
    },
    { key: 'returned', header: 'Returned', render: (l) => formatDate(l.returned_on) },
    {
      key: 'status',
      header: 'Status',
      render: (l) => {
        const s = STATUS[l.status] ?? { label: l.status, tone: 'neutral' }
        return <StatusBadge tone={s.tone}>{s.label}</StatusBadge>
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'cell-actions',
      render: (l) =>
        l.status === 'returned' ? (
          <span className="text-muted">—</span>
        ) : (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            aria-label={`Mark returned: ${l.book.title}, ${l.member.full_name}`}
            onClick={() => openReturn(l)}
          >
            <Icon name="returnBox" size={16} />
            <span>Mark returned</span>
          </button>
        ),
    },
  ]

  let body
  if (error) {
    body = <ErrorMessage title="Could not load loans" message={error.message} onRetry={reload} />
  } else if (!data) {
    body = <LoadingIndicator label="Loading loans…" />
  } else if (data.total === 0) {
    body =
      counts?.all === 0 && !settledQuery ? (
        <EmptyState icon="loan" title="No loans to show" message="No books have been checked out yet." />
      ) : (
        <EmptyState icon="search" title="No matching loans" message="No loans match the current search and filter." />
      )
  } else {
    body = (
      <div className={`list-region ${loading ? 'is-refreshing' : ''}`} aria-busy={loading}>
        <DataTable columns={columns} rows={loans} getRowKey={(l) => l.loan_id} caption="Loans" />
        <div className="list-footer">
          <p className="table-footnote" aria-live="polite">
            {describeRange({ page: data.page, pageSize: data.page_size, shown: loans.length, total: data.total, noun: 'loans' })}
            {data.as_of && <span className="table-footnote__muted"> · Statuses as of {formatDate(data.as_of)}</span>}
          </p>
          <Pagination
            page={data.page}
            totalPages={data.total_pages}
            onChange={(next) => setPaging({ key: pagingKey, page: next })}
            label="Loan list pages"
          />
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Loans"
        description="Book checkouts, due dates, and return status."
        actions={
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setOutcome(null)
              setCheckoutOpen(true)
            }}
          >
            <Icon name="plus" size={16} />
            <span>New checkout</span>
          </button>
        }
      />

      <div className={`workspace ${checkoutOpen ? 'has-panel' : ''}`}>
        <section className="panel" aria-label="Loans">
          <div className="toolbar">
            <SearchInput
              label="Search loans"
              value={query}
              onChange={setQuery}
              placeholder="Search by book, author, or member"
            />
            {loading && data && <span className="toolbar__status">Updating…</span>}
          </div>

          <div className="tabs" role="group" aria-label="Filter loans by status">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                className="tabs__tab"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
                <span className="tabs__count">{counts ? counts[f.value] : '–'}</span>
              </button>
            ))}
          </div>

          {outcome && (
            <div className="notice notice--success" role="status" tabIndex={-1} ref={outcomeRef}>
              <Icon name="check" />
              <p>{outcome}</p>
            </div>
          )}

          {body}
        </section>

        {checkoutOpen && (
          <CheckoutForm
            asOf={data?.as_of}
            onClose={() => setCheckoutOpen(false)}
            onCheckedOut={afterCheckout}
          />
        )}
      </div>

      <ConfirmDialog
        open={!!returning}
        title="Mark this loan returned?"
        message={
          returning
            ? `“${returning.book.title}”, borrowed by ${returning.member.full_name} on ${formatDate(returning.checked_out_on)}. It will be recorded as returned today.`
            : ''
        }
        confirmLabel="Mark returned"
        busyLabel="Returning…"
        danger={false}
        busy={returnBusy}
        error={returnError}
        onConfirm={confirmReturn}
        onCancel={cancelReturn}
      />
    </>
  )
}

export default LoansPage
