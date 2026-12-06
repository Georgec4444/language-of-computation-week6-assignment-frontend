import { useState } from 'react'
import { listLoans } from '../api/library'
import DataTable from '../components/DataTable'
import DisabledAction, { DisabledActionsNote } from '../components/DisabledAction'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import FormPanel, { FormField } from '../components/FormPanel'
import Icon from '../components/Icon'
import LoadingIndicator from '../components/LoadingIndicator'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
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

// Checkout sends only book_id and member_id; the server sets the dates
// (finding B8). Choosing the book and the member by search is built in stage 3,
// when checkout is switched on.
function CheckoutForm({ onClose }) {
  return (
    <FormPanel title="New checkout" subtitle="Lend a book to a member." submitLabel="Check out book" onClose={onClose}>
      <FormField label="Book" id="loan-book" hint="Search for the book by title, author, or ISBN.">
        <input id="loan-book" name="book_id" type="search" className="input" disabled placeholder="Book search is not available yet" />
      </FormField>
      <FormField label="Member" id="loan-member" hint="Search for an active member by name or email.">
        <input id="loan-member" name="member_id" type="search" className="input" disabled placeholder="Member search is not available yet" />
      </FormField>
      <div className="field">
        <p className="field__label">Due date</p>
        <p className="field__static" id="loan-due-rule">
          14 days after checkout. The library server sets it.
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

  const params = { status: filter, q: settledQuery, page, page_size: PAGE_SIZE }
  const { data, error, loading, reload } = useApiResource(
    (signal) => listLoans(params, { signal }),
    JSON.stringify(params),
  )
  const loans = data?.items ?? []
  const counts = data?.counts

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
          <span className="text-danger">
            {formatDate(l.due_on)}
            <span className="cell-note"> · {l.days_overdue} {l.days_overdue === 1 ? 'day' : 'days'} overdue</span>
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
          <DisabledAction icon="returnBox" label="Mark returned" subject={`${l.book.title}, ${l.member.full_name}`} />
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
        {loans.some((l) => l.status !== 'returned') && <DisabledActionsNote action="Mark returned" />}
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Loans"
        description="Book checkouts, due dates, and return status."
        actions={
          <button type="button" className="btn btn--primary" onClick={() => setCheckoutOpen(true)}>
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

          {body}
        </section>

        {checkoutOpen && <CheckoutForm onClose={() => setCheckoutOpen(false)} />}
      </div>
    </>
  )
}

export default LoansPage
