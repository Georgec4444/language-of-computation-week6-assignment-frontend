import { useState } from 'react'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Icon from '../components/Icon'
import LoadingIndicator from '../components/LoadingIndicator'
import PageHeader from '../components/PageHeader'
import { usePageTitle } from '../hooks/usePageTitle'

// DEVELOPMENT REVIEW ONLY. This page is not part of the application. It is
// registered only by the development server (see App.jsx), is not linked from
// the navigation, and is left out of the production build. It shows the
// reusable pieces that the list pages will use once the backend is connected.
// Nothing here contacts a backend, and all wording is placeholder wording.
// Delete this file, and its route, when those pieces are in use on real pages.
function ComponentPreviewPage() {
  usePageTitle('Component preview')
  const [retries, setRetries] = useState(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [outcome, setOutcome] = useState('Nothing chosen yet.')

  return (
    <>
      <PageHeader
        title="Component preview"
        description="Reusable pieces prepared for backend integration."
      />

      <div className="notice notice--gold">
        <Icon name="info" />
        <p>
          <strong>For development review only.</strong> This page is not part of the application and is
          not in the production build. Nothing here contacts a backend, and every message is placeholder
          wording.
        </p>
      </div>

      <div className="preview-grid">
        <section className="panel" aria-labelledby="preview-loading">
          <h2 className="panel__title" id="preview-loading">
            Loading indicator
          </h2>
          <p className="panel__subtitle">Shown while a list is being fetched.</p>
          <div className="preview-sample">
            <LoadingIndicator label="Loading (placeholder wording)…" />
          </div>
        </section>

        <section className="panel" aria-labelledby="preview-error">
          <h2 className="panel__title" id="preview-error">
            Error message
          </h2>
          <p className="panel__subtitle">Shown when a request fails. The real wording comes later.</p>
          <div className="preview-sample">
            <ErrorMessage
              title="Something went wrong (placeholder wording)"
              message="The real message will describe what failed, once the backend's error responses are known."
              onRetry={() => setRetries((n) => n + 1)}
            />
            <p className="preview-result" id="retry-count">
              Try again pressed {retries} {retries === 1 ? 'time' : 'times'}.
            </p>
          </div>
        </section>

        <section className="panel" aria-labelledby="preview-empty">
          <h2 className="panel__title" id="preview-empty">
            Empty state
          </h2>
          <p className="panel__subtitle">Already in use on Books, Members, and Loans.</p>
          <div className="preview-sample">
            <EmptyState
              icon="inbox"
              title="Nothing to show (placeholder wording)"
              message="Shown when a list has no records."
              headingLevel={3}
            />
          </div>
        </section>

        <section className="panel" aria-labelledby="preview-confirm">
          <h2 className="panel__title" id="preview-confirm">
            Delete confirmation
          </h2>
          <p className="panel__subtitle">Asks before anything is removed. Nothing is deleted here.</p>
          <div className="preview-sample">
            <button type="button" className="btn btn--secondary" onClick={() => setDialogOpen(true)}>
              Show delete confirmation
            </button>
            <p className="preview-result" id="confirm-outcome">
              {outcome}
            </p>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={dialogOpen}
        title="Delete “Example record”? (placeholder wording)"
        message="The real message will say what deleting does, once the backend's delete behavior is known. Nothing is deleted on this page."
        confirmLabel="Delete"
        onConfirm={() => {
          setDialogOpen(false)
          setOutcome('Delete was confirmed. Nothing was deleted.')
        }}
        onCancel={() => {
          setDialogOpen(false)
          setOutcome('Delete was cancelled.')
        }}
      />
    </>
  )
}

export default ComponentPreviewPage
