import { useEffect, useRef } from 'react'
import Icon from './Icon'

// Side panel for add/edit forms.
//
// A form that cannot save yet (canSave false, the default) keeps its submit
// button switched off and says so plainly. A form that can save passes
// onSubmit: an async function that returns true when the backend accepted the
// change. The panel then closes and returns focus to the button that opened
// it. While the request is on its way (busy), the submit button shows
// busyLabel and cannot be pressed twice. formError is shown as an alert above
// the buttons, and the form keeps everything the reader entered.
//
// On open, the panel scrolls itself into view and takes keyboard focus, so it
// is never opened out of sight. Escape, Cancel, and X all close it and return
// focus to the button that opened it.
function FormPanel({
  title,
  subtitle,
  submitLabel,
  busyLabel = 'Saving…',
  onClose,
  onSubmit,
  canSave = false,
  busy = false,
  formError = null,
  children,
}) {
  const panelRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    // Remember what opened the panel (ignoring focus already inside it, which
    // happens when React re-runs this effect in development).
    if (!panel.contains(document.activeElement)) {
      openerRef.current = document.activeElement
    }

    // Bring the panel into view if its top is hidden under the sticky top
    // bar, above the screen, or too far down to notice.
    const topbarBottom = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0
    const top = panel.getBoundingClientRect().top
    if (top < topbarBottom || top > window.innerHeight - 160) {
      panel.scrollIntoView({ block: 'start' })
    }
    panel.focus({ preventScroll: true })
  }, [])

  const close = () => {
    onClose()
    const opener = openerRef.current
    if (opener && opener !== document.body && opener.isConnected) opener.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented && !busy) {
      e.stopPropagation()
      close()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!canSave || busy || !onSubmit) return
    const accepted = await onSubmit()
    if (accepted) close()
  }

  return (
    // tabIndex -1 lets the panel receive focus from code without adding a Tab
    // stop. The keydown handler catches Escape from the panel or its controls.
    <aside
      className="panel form-panel"
      aria-label={title}
      ref={panelRef}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
    >
      <div className="panel__header">
        <div>
          <h2 className="panel__title">{title}</h2>
          {subtitle && <p className="panel__subtitle">{subtitle}</p>}
        </div>
        <button type="button" className="icon-btn" onClick={close} aria-label="Close form">
          <Icon name="close" />
        </button>
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        {children}

        {formError && (
          <div className="form-error" role="alert">
            <Icon name="info" />
            <p>{formError}</p>
          </div>
        )}

        {!canSave && (
          <div className="notice notice--muted">
            <Icon name="info" />
            <p>
              Saving is not available yet. Sending changes to the backend is
              still being built, and these fields will follow the
              backend&apos;s API specification.
            </p>
          </div>
        )}

        <div className="form__actions">
          <button type="button" className="btn btn--secondary" onClick={close} disabled={busy}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={!canSave || busy} aria-busy={busy}>
            {busy ? busyLabel : submitLabel}
          </button>
        </div>
      </form>
    </aside>
  )
}

// error is a message for this one field, shown under it in the danger color.
// The field's input should point to it with aria-describedby={`${id}-error`}.
export function FormField({ label, id, hint, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {hint && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

export default FormPanel
