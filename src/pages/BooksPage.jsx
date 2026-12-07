import { useEffect, useRef, useState } from 'react'
import { addBook, deleteBook, getBook, listBooks, updateBook } from '../api/library'
import ConfirmDialog from '../components/ConfirmDialog'
import DataTable from '../components/DataTable'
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
import { LIBRARY_CHANGED } from '../hooks/useBackendHealth'
import { usePageTitle } from '../hooks/usePageTitle'
import { describeRange, formatYear } from '../utils/format'

// The backend returns at most 100 books per request; 25 is its default.
// Only the current page is ever held in the browser.
const PAGE_SIZE = 25
const READ_ONLY_NOTE_ID = 'books-read-only-note'

// Field names follow the backend's BookCreate and BookUpdate schemas, so that
// validation messages from the backend land beside the right field.
const FIELDS = ['title', 'authors', 'isbn', 'publication_year']
const LABELS = { title: 'Title', authors: 'Authors', isbn: 'ISBN', publication_year: 'Publication year' }
const HINTS = {
  authors: 'Separate several names with commas.',
  isbn: 'Optional. ISBN-10 or ISBN-13; hyphens and spaces are fine.',
  publication_year: 'Optional. A whole number; use a minus sign for years BCE, for example -500.',
}
const REQUIRED = { title: 'Enter a title.', authors: 'Enter at least one author.' }
const EMPTY_BOOK = { title: '', authors: '', isbn: '', publication_year: '' }

function toFormValues(book) {
  if (!book) return EMPTY_BOOK
  return {
    title: book.title ?? '',
    authors: book.authors ?? '',
    isbn: book.isbn_13 ?? book.isbn_10 ?? '',
    publication_year: book.publication_year === null || book.publication_year === undefined ? '' : String(book.publication_year),
  }
}

// The year as the backend wants it: a whole number, or null for unknown.
// Returns undefined when the text is not a whole number.
function yearValue(text) {
  const t = text.trim()
  if (t === '') return null
  return /^-?\d+$/.test(t) ? Number(t) : undefined
}

// What to send: for a new book, the required fields plus any optional ones
// filled in; for an existing book, only editable fields that changed (an
// emptied ISBN or year is sent as null).
function changesToSend(values, book) {
  const t = Object.fromEntries(FIELDS.map((f) => [f, values[f].trim()]))
  if (!book) {
    const body = { title: t.title, authors: t.authors }
    if (t.isbn) body.isbn = t.isbn
    if (t.publication_year !== '') body.publication_year = yearValue(t.publication_year)
    return body
  }
  const before = toFormValues(book)
  const changes = {}
  for (const f of book.editable_fields) {
    if (t[f] === before[f]) continue
    if (f === 'publication_year') changes[f] = yearValue(t[f])
    else if (f === 'isbn') changes[f] = t[f] === '' ? null : t[f]
    else changes[f] = t[f]
  }
  return changes
}

// Add a book, or edit one added through the library. book is a BookDetail
// (with editable_fields); fields the backend will not change are shown but
// locked, with the reason.
function BookForm({ book, onClose, onSaved }) {
  const [values, setValues] = useState(() => toFormValues(book))
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [busy, setBusy] = useState(false)
  const [focusRequest, setFocusRequest] = useState(null)
  useEffect(() => {
    if (focusRequest && !busy) document.getElementById(`book-${focusRequest.field}`)?.focus()
  }, [focusRequest, busy])

  const editable = (f) => !book || book.editable_fields.includes(f)
  const lockedSome = book && FIELDS.some((f) => !editable(f))

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    setFieldErrors((errs) => ({ ...errs, [field]: undefined }))
  }

  const submit = async () => {
    setFormError(null)
    const errors = {}
    for (const [f, message] of Object.entries(REQUIRED)) if (editable(f) && !values[f].trim()) errors[f] = message
    if (editable('publication_year') && yearValue(values.publication_year) === undefined) {
      errors.publication_year = 'Enter a whole number, such as 1999, or -500 for 500 BCE.'
    }
    setFieldErrors(errors)
    const firstWrong = FIELDS.find((f) => errors[f])
    if (firstWrong) {
      setFocusRequest({ field: firstWrong })
      return false
    }
    const body = changesToSend(values, book)
    if (book && Object.keys(body).length === 0) {
      setFormError('Nothing has changed.')
      return false
    }
    setBusy(true)
    try {
      const saved = book ? await updateBook(book.book_id, body) : await addBook(body)
      onSaved(saved, !book)
      return true
    } catch (err) {
      const placed = {}
      for (const d of err.details ?? []) if (FIELDS.includes(d.field)) placed[d.field] = d.message
      if (err.code === 'isbn_taken') placed.isbn = err.message
      if (Object.keys(placed).length) {
        setFieldErrors(placed)
        setFocusRequest({ field: FIELDS.find((f) => placed[f]) })
      } else {
        setFormError(err.message)
      }
      return false
    } finally {
      setBusy(false)
    }
  }

  return (
    <FormPanel
      title={book ? 'Edit book' : 'Add a book'}
      subtitle={book ? book.title : 'Enter the details for a new catalog record. The library gets one copy.'}
      submitLabel={book ? 'Save changes' : 'Add book'}
      busyLabel="Saving…"
      canSave
      busy={busy}
      formError={formError}
      onSubmit={submit}
      onClose={onClose}
    >
      {lockedSome && (
        <div className="notice notice--muted book-locked-note" id="book-locked-note">
          <Icon name="info" />
          <p>
            This book has been lent, so its title, authors, and ISBN are kept as they were for the loan history. Only
            the publication year can still be corrected.
          </p>
        </div>
      )}
      {FIELDS.map((name) => {
        const id = `book-${name}`
        const error = fieldErrors[name]
        const locked = !editable(name)
        const hint = locked ? null : HINTS[name]
        return (
          <FormField key={name} label={LABELS[name]} id={id} hint={hint} error={error}>
            <input
              id={id}
              name={name}
              className={`input ${name === 'isbn' ? 'input--mono' : ''}`}
              value={values[name]}
              onChange={update(name)}
              autoComplete="off"
              inputMode={name === 'publication_year' ? 'numeric' : undefined}
              readOnly={locked}
              aria-readonly={locked || undefined}
              aria-invalid={error ? true : undefined}
              aria-describedby={
                [hint && `${id}-hint`, error && `${id}-error`, locked && 'book-locked-note'].filter(Boolean).join(' ') ||
                undefined
              }
              disabled={busy}
            />
          </FormField>
        )
      })}
    </FormPanel>
  )
}

function BooksPage() {
  usePageTitle('Books')
  const { query, setQuery, settledQuery, page, setPage } = useSearchPaging()
  // null = form closed, 'new' = add form, otherwise the BookDetail being edited
  const [editing, setEditing] = useState(null)
  // The confirmation that is open: { kind: 'delete' | 'kept', book }.
  const [pending, setPending] = useState(null)
  const [dialogBusy, setDialogBusy] = useState(false)
  const [dialogError, setDialogError] = useState(null)
  // The book whose Edit or Delete is waiting for the backend's answer.
  const [busyId, setBusyId] = useState(null)
  // The result of the last change, shown and announced above the list.
  const [outcome, setOutcome] = useState(null)
  const outcomeRef = useRef(null)
  const [focusOutcome, setFocusOutcome] = useState(0)
  useEffect(() => {
    if (focusOutcome) outcomeRef.current?.focus()
  }, [focusOutcome])

  const params = { q: settledQuery, page, page_size: PAGE_SIZE }
  const { data, error, loading, reload } = useApiResource(
    (signal) => listBooks(params, { signal }),
    JSON.stringify(params),
  )

  const books = data?.items ?? []
  const hasImported = books.some((b) => b.source === 'csv')

  const report = (text, tone = 'success', extra = {}) => {
    setOutcome({ text, tone, ...extra })
    if (extra.moveFocus) setFocusOutcome((n) => n + 1)
  }

  const afterSave = (saved, isNew) => {
    if (isNew) {
      window.dispatchEvent(new Event(LIBRARY_CHANGED))
      report(`Added “${saved.title}” to the catalog as book ${saved.book_id.toLocaleString('en-US')}, with one copy.`, 'success', { showTitle: saved.title })
    } else {
      report(`Saved the changes to “${saved.title}”.`)
    }
    reload()
  }

  // Edit and Delete first ask the backend what it allows for this book
  // (BookDetail.editable_fields and deletable): the list does not say.
  const withDetail = async (book, then) => {
    setOutcome(null)
    setDialogError(null)
    setBusyId(book.book_id)
    try {
      then(await getBook(book.book_id))
    } catch (err) {
      report(err.message, 'error')
      if (err.status === 404) reload()
    } finally {
      setBusyId(null)
    }
  }
  const startEdit = (book) =>
    withDetail(book, (detail) => {
      if (detail.editable_fields.length) setEditing(detail)
      else setPending({ kind: 'locked', book: detail })
    })
  const startDelete = (book) => withDetail(book, (detail) => setPending({ kind: detail.deletable ? 'delete' : 'kept', book: detail }))

  const closeDialog = () => {
    setPending(null)
    setDialogError(null)
  }
  const confirmDelete = async () => {
    const { book } = pending
    setDialogBusy(true)
    setDialogError(null)
    try {
      await deleteBook(book.book_id)
      setPending(null)
      report(`Deleted “${book.title}” and its copy from the catalog.`, 'success', { moveFocus: true })
      window.dispatchEvent(new Event(LIBRARY_CHANGED))
      reload()
    } catch (err) {
      if (err.code === 'book_has_loan_history') setPending({ kind: 'kept', book })
      setDialogError(err.message)
      if (err.status === 404) reload()
    } finally {
      setDialogBusy(false)
    }
  }

  let dialog = { title: '', message: '', onConfirm: null }
  if (pending?.kind === 'delete') {
    dialog = {
      title: `Delete “${pending.book.title}”?`,
      message: 'The book and its copy are removed from the catalog. It has never been lent, so no loan history is lost. This cannot be undone.',
      onConfirm: confirmDelete,
    }
  } else if (pending?.kind === 'kept') {
    dialog = {
      title: `“${pending.book.title}” cannot be deleted`,
      message: 'This book has been lent before, so the library keeps it: every past loan still refers to it. Its publication year can still be corrected with Edit.',
      onConfirm: null,
    }
  } else if (pending?.kind === 'locked') {
    dialog = {
      title: `“${pending.book.title}” cannot be edited`,
      message: 'The backend allows no changes to this book.',
      onConfirm: null,
    }
  }

  const columns = [
    {
      key: 'title',
      header: 'Title',
      className: 'cell-wrap',
      render: (b) => (
        <div className="cell-primary">
          <span className="cell-primary__title">{b.title}</span>
          <span className="cell-primary__sub">{b.authors}</span>
        </div>
      ),
    },
    {
      key: 'isbn',
      header: 'ISBN',
      className: 'mono cell-compact',
      render: (b) => b.isbn_13 ?? b.isbn_10 ?? '—',
    },
    { key: 'year', header: 'Year', className: 'cell-compact', render: (b) => formatYear(b.publication_year) },
    {
      key: 'availability',
      header: 'Availability',
      className: 'cell-compact',
      render: (b) =>
        b.available_copies > 0 ? (
          <StatusBadge tone="success">
            {b.available_copies} of {b.total_copies} available
          </StatusBadge>
        ) : (
          <StatusBadge tone="neutral">All on loan</StatusBadge>
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'cell-actions',
      render: (b) =>
        b.source === 'csv' ? (
          <span className="text-muted read-only-label">Read-only</span>
        ) : (
          <div className="row-actions">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              aria-label={`Edit: ${b.title}`}
              onClick={() => startEdit(b)}
              disabled={busyId === b.book_id}
            >
              <Icon name="edit" size={16} />
              <span>Edit</span>
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              aria-label={`Delete: ${b.title}`}
              onClick={() => startDelete(b)}
              disabled={busyId === b.book_id}
            >
              <Icon name="trash" size={16} />
              <span>Delete</span>
            </button>
          </div>
        ),
    },
  ]

  let body
  if (error) {
    body = <ErrorMessage title="Could not load the catalog" message={error.message} onRetry={reload} />
  } else if (!data) {
    body = <LoadingIndicator label="Loading books…" />
  } else if (data.total === 0) {
    body = settledQuery ? (
      <EmptyState
        icon="search"
        title="No matching books"
        message={`Nothing matches “${settledQuery}”. Try a title, an author, a year, or an ISBN.`}
      />
    ) : (
      <EmptyState icon="book" title="No books to show" message="The catalog is empty." />
    )
  } else {
    body = (
      <div className={`list-region ${loading ? 'is-refreshing' : ''}`} aria-busy={loading}>
        <DataTable columns={columns} rows={books} getRowKey={(b) => b.book_id} caption="Book catalog" />
        <div className="list-footer">
          <p className="table-footnote" aria-live="polite">
            {describeRange({ page: data.page, pageSize: data.page_size, shown: books.length, total: data.total, noun: 'books' })}
          </p>
          <Pagination page={data.page} totalPages={data.total_pages} onChange={setPage} label="Book catalog pages" />
        </div>
        {hasImported && (
          <p className="disabled-note" id={READ_ONLY_NOTE_ID}>
            <Icon name="info" size={14} />
            <span>
              Books imported from the Goodbooks-10k catalog are read-only, so they have no Edit or Delete. Books
              added through the library can be edited.
            </span>
          </p>
        )}
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Books"
        description="Search the catalog and manage book records."
        actions={
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setOutcome(null)
              setEditing('new')
            }}
          >
            <Icon name="plus" size={16} />
            <span>Add book</span>
          </button>
        }
      />

      <div className={`workspace ${editing ? 'has-panel' : ''}`}>
        <section className="panel" aria-label="Book catalog">
          <div className="toolbar">
            <SearchInput
              label="Search books"
              value={query}
              onChange={setQuery}
              placeholder="Search by title, author, year, or ISBN"
            />
            {loading && data && <span className="toolbar__status">Updating…</span>}
          </div>

          {outcome && (
            <div
              className={`notice ${outcome.tone === 'error' ? 'notice--error' : 'notice--success'}`}
              role={outcome.tone === 'error' ? 'alert' : 'status'}
              tabIndex={-1}
              ref={outcomeRef}
            >
              <Icon name={outcome.tone === 'error' ? 'info' : 'check'} />
              <p>
                {outcome.text}
                {outcome.showTitle && settledQuery !== outcome.showTitle && (
                  <>
                    {' '}
                    <button type="button" className="link-button" onClick={() => setQuery(outcome.showTitle)}>
                      Show this book
                    </button>
                  </>
                )}
              </p>
            </div>
          )}

          {body}
        </section>

        {editing && (
          <BookForm
            key={editing === 'new' ? 'new' : editing.book_id}
            book={editing === 'new' ? null : editing}
            onClose={() => setEditing(null)}
            onSaved={afterSave}
          />
        )}
      </div>

      <ConfirmDialog
        open={!!pending}
        title={dialog.title}
        message={dialog.message}
        confirmLabel="Delete"
        cancelLabel={dialog.onConfirm ? 'Cancel' : 'Close'}
        busyLabel="Deleting…"
        danger
        busy={dialogBusy}
        error={dialogError}
        onConfirm={dialog.onConfirm}
        onCancel={closeDialog}
      />
    </>
  )
}

export default BooksPage
