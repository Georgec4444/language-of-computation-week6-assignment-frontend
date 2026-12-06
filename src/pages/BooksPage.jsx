import { useState } from 'react'
import { listBooks } from '../api/library'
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
import { describeRange, formatYear } from '../utils/format'

// The backend returns at most 100 books per request; 25 is its default.
// Only the current page is ever held in the browser.
const PAGE_SIZE = 25
const READ_ONLY_NOTE_ID = 'books-read-only-note'

// Field names follow the backend's BookCreate and BookUpdate schemas, so that
// validation messages from the backend can be placed beside the right field.
const EMPTY_BOOK = { title: '', authors: '', isbn: '', publication_year: '' }

function toFormValues(book) {
  if (!book) return EMPTY_BOOK
  return {
    title: book.title ?? '',
    authors: book.authors ?? '',
    isbn: book.isbn_13 ?? book.isbn_10 ?? '',
    publication_year: book.publication_year ?? '',
  }
}

function BookForm({ book, onClose }) {
  const [values, setValues] = useState(() => toFormValues(book))
  const update = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }))

  return (
    <FormPanel
      title={book ? 'Edit book' : 'Add a book'}
      subtitle={book ? book.title : 'Enter the details for a new catalog record.'}
      submitLabel={book ? 'Save changes' : 'Add book'}
      onClose={onClose}
    >
      <FormField label="Title" id="book-title">
        <input id="book-title" name="title" className="input" value={values.title} onChange={update('title')} />
      </FormField>
      <FormField label="Authors" id="book-authors" hint="Separate several names with commas.">
        <input id="book-authors" name="authors" className="input" value={values.authors} onChange={update('authors')} />
      </FormField>
      <FormField label="ISBN" id="book-isbn" hint="ISBN-10 or ISBN-13. Hyphens and spaces are fine.">
        <input id="book-isbn" name="isbn" className="input input--mono" value={values.isbn} onChange={update('isbn')} />
      </FormField>
      <FormField label="Publication year" id="book-year" hint="Optional. Use a minus sign for years BCE.">
        <input
          id="book-year"
          name="publication_year"
          className="input"
          value={values.publication_year}
          onChange={update('publication_year')}
          inputMode="numeric"
        />
      </FormField>
    </FormPanel>
  )
}

function BooksPage() {
  usePageTitle('Books')
  const { query, setQuery, settledQuery, page, setPage } = useSearchPaging()
  // null = form closed, 'new' = add form, otherwise the book being edited
  const [editing, setEditing] = useState(null)

  const params = { q: settledQuery, page, page_size: PAGE_SIZE }
  const { data, error, loading, reload } = useApiResource(
    (signal) => listBooks(params, { signal }),
    JSON.stringify(params),
  )

  const books = data?.items ?? []
  const hasImported = books.some((b) => b.source === 'csv')
  const hasEditable = books.some((b) => b.source !== 'csv')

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
              onClick={() => setEditing(b)}
            >
              <Icon name="edit" size={16} />
              <span>Edit</span>
            </button>
            <DisabledAction icon="trash" label="Delete" subject={b.title} />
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
        {hasEditable && <DisabledActionsNote action="Delete" />}
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Books"
        description="Search the catalog and manage book records."
        actions={
          <button type="button" className="btn btn--primary" onClick={() => setEditing('new')}>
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
          {body}
        </section>

        {editing && (
          <BookForm
            key={editing === 'new' ? 'new' : editing.book_id}
            book={editing === 'new' ? null : editing}
            onClose={() => setEditing(null)}
          />
        )}
      </div>
    </>
  )
}

export default BooksPage
