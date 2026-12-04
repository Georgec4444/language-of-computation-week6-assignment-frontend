import { BACKEND_CONNECTED, DISABLED_REASON } from '../config/backend'
import Icon from './Icon'

const NOTE_ID = 'disabled-actions-note'

// A visible-but-inactive action. Uses aria-disabled (not `disabled`) so the
// button stays focusable and can be described.
//
// - `label` is the short visible text ("Delete").
// - `subject` names what the action applies to ("Pride and Prejudice"), so
//   each button has a distinct name for screen-reader users.
// - The reason it is switched off comes from <DisabledActionsNote />, which
//   every disabled action points to with aria-describedby.
function DisabledAction({ icon, label, subject, reason = DISABLED_REASON, variant = 'ghost' }) {
  return (
    <button
      type="button"
      className={`btn btn--${variant} btn--sm`}
      aria-disabled="true"
      aria-label={subject ? `${label}: ${subject}` : undefined}
      aria-describedby={NOTE_ID}
      title={reason}
      onClick={(e) => e.preventDefault()}
    >
      {icon && <Icon name={icon} size={16} />}
      <span>{label}</span>
    </button>
  )
}

// One visible sentence per list explaining why its actions are switched off.
// Render it once on any page that shows DisabledAction buttons.
export function DisabledActionsNote({ action }) {
  if (BACKEND_CONNECTED) return null
  return (
    <p className="disabled-note" id={NOTE_ID}>
      <Icon name="info" size={14} />
      <span>{action} is turned off until the backend is connected.</span>
    </p>
  )
}

export default DisabledAction
