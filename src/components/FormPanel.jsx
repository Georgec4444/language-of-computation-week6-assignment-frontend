import { useEffect, useRef } from 'react'
import { SAVING_ENABLED } from '../config/backend'
import Icon from './Icon'

// Side panel for add/edit forms. The submit button stays disabled until
// saving to the backend is switched on, and the panel says so plainly.
//
// On open, the panel scrolls itself into view and takes keyboard focus, so it
// is never opened out of sight. Escape, Cancel, and X all close it and return
// focus to the button that opened it.
function FormPanel({ title, subtitle, submitLabel, onClose, children }) {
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
    if (e.key === 'Escape' && !e.defaultPrevented) {
      e.stopPropagation()
      close()
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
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

        {!SAVING_ENABLED && (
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
          <button type="button" className="btn btn--secondary" onClick={close}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={!SAVING_ENABLED}>
            {submitLabel}
          </button>
        </div>
      </form>
    </aside>
  )
}

export function FormField({ label, id, hint, children }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {hint && <p className="field__hint">{hint}</p>}
    </div>
  )
}

export default FormPanel
