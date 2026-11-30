import Icon from './Icon'

// `headingLevel` sets which heading tag the title uses. It is 2 inside a page
// that already has an h1, and 1 when the empty state is the whole page.
// The look is the same either way; only the document outline changes.
function EmptyState({ icon = 'inbox', title, message, headingLevel = 2, children }) {
  const Heading = `h${headingLevel}`
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <Icon name={icon} size={28} />
      </div>
      <Heading className="empty-state__title">{title}</Heading>
      {message && <p className="empty-state__message">{message}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  )
}

export default EmptyState
