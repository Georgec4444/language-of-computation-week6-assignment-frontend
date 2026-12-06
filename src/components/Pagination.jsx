import { useEffect, useRef } from 'react'
import Icon from './Icon'

// Previous / Next for a list the backend returns one page at a time.
// Nothing is shown when everything fits on one page.
//
// When Previous or Next is switched off because the first or last page has
// been reached, keyboard focus moves to the other button instead of being
// lost.
function Pagination({ page, totalPages, onChange, label }) {
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const movedRef = useRef(null)

  useEffect(() => {
    const moved = movedRef.current
    movedRef.current = null
    if (moved === 'next' && page >= totalPages) prevRef.current?.focus()
    if (moved === 'prev' && page <= 1) nextRef.current?.focus()
  }, [page, totalPages])

  if (!totalPages || totalPages <= 1) return null

  const go = (direction) => {
    movedRef.current = direction
    onChange(direction === 'next' ? page + 1 : page - 1)
  }

  return (
    <nav className="pagination" aria-label={label}>
      <button
        ref={prevRef}
        type="button"
        className="btn btn--secondary btn--sm pagination__prev"
        onClick={() => go('prev')}
        disabled={page <= 1}
      >
        <Icon name="arrowLeft" size={16} />
        <span>Previous</span>
      </button>
      <span className="pagination__status">
        Page {page.toLocaleString('en-US')} of {totalPages.toLocaleString('en-US')}
      </span>
      <button
        ref={nextRef}
        type="button"
        className="btn btn--secondary btn--sm pagination__next"
        onClick={() => go('next')}
        disabled={page >= totalPages}
      >
        <span>Next</span>
        <Icon name="arrowRight" size={16} />
      </button>
    </nav>
  )
}

export default Pagination
