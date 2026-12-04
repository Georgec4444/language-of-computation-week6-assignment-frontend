import Icon from './Icon'

// Shows that something went wrong, in the caller's words. This component
// knows nothing about the backend: the title, the message, and what "try
// again" does are all passed in. role="alert" makes a screen reader announce
// it as soon as it appears.
function ErrorMessage({ title, message, onRetry, retryLabel = 'Try again', children }) {
  return (
    <div className="error-message" role="alert">
      <Icon name="info" size={20} />
      <div className="error-message__body">
        <p className="error-message__title">{title}</p>
        {message && <p className="error-message__text">{message}</p>}
        {children}
        {onRetry && (
          <button type="button" className="btn btn--secondary btn--sm error-message__retry" onClick={onRetry}>
            {retryLabel}
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorMessage
