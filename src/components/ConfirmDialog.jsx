import { useEffect, useId, useRef } from 'react'

// Asks the reader to confirm before something that cannot easily be taken
// back, such as a delete. It decides nothing itself: the wording and what
// happens on confirm are passed in by the caller.
//
// It uses the browser's own <dialog>, opened as a modal. That gives, without
// extra code: focus kept inside the dialog, the page behind it made inert,
// Escape to cancel, and focus returned to the button that opened it.
//
// Cancel comes first, so it receives focus when the dialog opens. Pressing
// Enter by habit therefore cancels instead of confirming.
//
// Without onConfirm the dialog only informs: it has one button, Cancel
// (pass cancelLabel="Close").
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  busy = false,
  busyLabel = 'Working…',
  error = null,
  danger = true,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null)
  const titleId = useId()
  const messageId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Escape fires "cancel" on the dialog. The parent owns the open state, so
  // the browser's own closing is stopped and the parent is told instead.
  const handleCancel = (e) => {
    e.preventDefault()
    if (!busy) onCancel()
  }

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby={titleId}
      aria-describedby={message ? messageId : undefined}
      onCancel={handleCancel}
    >
      <h2 className="confirm-dialog__title" id={titleId}>
        {title}
      </h2>
      {message && (
        <p className="confirm-dialog__message" id={messageId}>
          {message}
        </p>
      )}
      {error && (
        <p className="confirm-dialog__error" role="alert">
          {error}
        </p>
      )}
      <div className="confirm-dialog__actions">
        <button type="button" className="btn btn--secondary" onClick={onCancel} disabled={busy}>
          {cancelLabel}
        </button>
        {onConfirm && (
          <button type="button" className={`btn ${danger ? 'btn--danger' : 'btn--primary'}`} onClick={onConfirm} disabled={busy} aria-busy={busy}>
            {busy ? busyLabel : confirmLabel}
          </button>
        )}
      </div>
    </dialog>
  )
}

export default ConfirmDialog
