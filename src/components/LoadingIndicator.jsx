// Shown while something is being fetched. The caller supplies the wording.
// role="status" lets a screen reader announce it without interrupting.
// The spinner is decoration; with reduced motion it stays still and the text
// carries the meaning.
function LoadingIndicator({ label = 'Loading…' }) {
  return (
    <div className="loading" role="status">
      <span className="loading__spinner" aria-hidden="true" />
      <span className="loading__label">{label}</span>
    </div>
  )
}

export default LoadingIndicator
