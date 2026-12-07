import { useEffect, useRef, useState } from 'react'
import { addMember, getMember, listMembers, removeMember, updateMember } from '../api/library'
import ConfirmDialog from '../components/ConfirmDialog'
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
import { describeRange, formatDate, initials } from '../utils/format'

// 24 cards fill rows of two, three, or four evenly.
const PAGE_SIZE = 24

// The backend's two member statuses (docs/openapi-473c12f.json, Member.status).
const STATUS = {
  active: { label: 'Active', tone: 'success' },
  suspended: { label: 'Suspended', tone: 'warning' },
}

// Field names follow the backend's MemberCreate and MemberUpdate schemas, so
// a validation message from the backend lands beside the field it names.
const FIELDS = ['first_name', 'last_name', 'email', 'phone']
const LABELS = { first_name: 'First name', last_name: 'Last name', email: 'Email', phone: 'Phone' }
const REQUIRED = { first_name: 'Enter a first name.', last_name: 'Enter a last name.', email: 'Enter an email address.' }
const EMPTY_MEMBER = { first_name: '', last_name: '', email: '', phone: '' }

function toFormValues(member) {
  if (!member) return EMPTY_MEMBER
  return {
    first_name: member.first_name ?? '',
    last_name: member.last_name ?? '',
    email: member.email ?? '',
    phone: member.phone ?? '',
  }
}

// What to send: everything for a new member (an empty phone is left out);
// only what changed for an existing one (an emptied phone is sent as null,
// which removes it).
function changesToSend(values, original) {
  const trimmed = Object.fromEntries(FIELDS.map((f) => [f, values[f].trim()]))
  if (!original) {
    const body = { first_name: trimmed.first_name, last_name: trimmed.last_name, email: trimmed.email }
    if (trimmed.phone) body.phone = trimmed.phone
    return body
  }
  const before = toFormValues(original)
  const changes = {}
  for (const f of FIELDS) {
    if (trimmed[f] !== before[f]) changes[f] = f === 'phone' && trimmed[f] === '' ? null : trimmed[f]
  }
  return changes
}

function MemberForm({ member, onClose, onSaved }) {
  const [values, setValues] = useState(() => toFormValues(member))
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [busy, setBusy] = useState(false)
  // The field to focus after the next render. Focus waits until the form is
  // unlocked: a field that is switched off while saving cannot take focus.
  const [focusRequest, setFocusRequest] = useState(null)
  useEffect(() => {
    if (focusRequest && !busy) document.getElementById(`member-${focusRequest.field}`)?.focus()
  }, [focusRequest, busy])
  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    setFieldErrors((errs) => ({ ...errs, [field]: undefined }))
  }

  const submit = async () => {
    setFormError(null)
    const errors = {}
    for (const [f, message] of Object.entries(REQUIRED)) if (!values[f].trim()) errors[f] = message
    setFieldErrors(errors)
    const firstWrong = FIELDS.find((f) => errors[f])
    if (firstWrong) {
      document.getElementById(`member-${firstWrong}`)?.focus()
      return false
    }
    const body = changesToSend(values, member)
    if (member && Object.keys(body).length === 0) {
      setFormError('Nothing has changed.')
      return false
    }
    setBusy(true)
    try {
      const saved = member ? await updateMember(member.member_id, body) : await addMember(body)
      onSaved(saved, !member)
      return true
    } catch (err) {
      const placed = {}
      for (const d of err.details ?? []) if (FIELDS.includes(d.field)) placed[d.field] = d.message
      if (err.code === 'email_taken') placed.email = err.message
      if (Object.keys(placed).length) {
        setFieldErrors(placed)
        setFocusRequest({ field: FIELDS.find((f) => placed[f]) })
      } else {
        setFormError(err.message)
      }
      return false
    } finally {
      setBusy(false)
    }
  }

  const field = (name, props = {}) => {
    const id = `member-${name}`
    const error = fieldErrors[name]
    const hint = name === 'phone' ? 'Optional.' : name === 'email' ? 'Each member needs a different address.' : null
    return (
      <FormField label={LABELS[name]} id={id} hint={hint} error={error}>
        <input
          id={id}
          name={name}
          className="input"
          value={values[name]}
          onChange={update(name)}
          autoComplete="off"
          aria-invalid={error ? true : undefined}
          aria-describedby={[hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined}
          disabled={busy}
          {...props}
        />
      </FormField>
    )
  }

  return (
    <FormPanel
      title={member ? 'Edit member' : 'Add a member'}
      subtitle={member ? member.full_name : 'Register a new library member.'}
      submitLabel={member ? 'Save changes' : 'Add member'}
      busyLabel="Saving…"
      canSave
      busy={busy}
      formError={formError}
      onSubmit={submit}
      onClose={onClose}
    >
      {field('first_name')}
      {field('last_name')}
      {field('email', { type: 'email' })}
      {field('phone', { type: 'tel' })}
    </FormPanel>
  )
}

function MemberCard({ member, onEdit, onToggleStatus, onRemove, busy }) {
  const status = STATUS[member.status] ?? { label: member.status, tone: 'neutral' }
  const active = member.status === 'active'
  return (
    <article className="member-card">
      <div className="member-card__top">
        <div className="avatar" aria-hidden="true">
          {initials(member.full_name)}
        </div>
        <div className="member-card__identity">
          {/* h2: each card sits directly under the page's h1. */}
          <h2 className="member-card__name">{member.full_name}</h2>
          {/* Truncated visually; the full address is in the DOM for screen
              readers and shown in a tooltip on hover or keyboard focus. */}
          <div className="member-card__email-wrap" tabIndex={0}>
            <p className="member-card__email">{member.email}</p>
            <span className="member-card__email-tip" aria-hidden="true">
              {member.email}
            </span>
          </div>
        </div>
        <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
      </div>

      <dl className="member-card__meta">
        <div>
          <dt>Member since</dt>
          <dd>{formatDate(member.member_since)}</dd>
        </div>
        <div>
          <dt>Active loans</dt>
          <dd>
            {member.active_loans}
            {member.overdue_loans > 0 && <span className="text-danger"> ({member.overdue_loans} overdue)</span>}
          </dd>
        </div>
        {member.phone && (
          <div>
            <dt>Phone</dt>
            <dd>{member.phone}</dd>
          </div>
        )}
      </dl>

      <div className="member-card__actions">
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          aria-label={`Edit: ${member.full_name}`}
          onClick={() => onEdit(member)}
          disabled={busy}
        >
          <Icon name="edit" size={16} />
          <span>Edit</span>
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          aria-label={`${active ? 'Suspend' : 'Reactivate'}: ${member.full_name}`}
          onClick={() => onToggleStatus(member)}
          disabled={busy}
        >
          <Icon name={active ? 'circle' : 'check'} size={16} />
          <span>{active ? 'Suspend' : 'Reactivate'}</span>
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          aria-label={`Remove: ${member.full_name}`}
          onClick={(e) => onRemove(member, e.currentTarget)}
          disabled={busy}
        >
          <Icon name="trash" size={16} />
          <span>Remove</span>
        </button>
      </div>
    </article>
  )
}

function MembersPage() {
  usePageTitle('Members')
  const { query, setQuery, settledQuery, page, setPage } = useSearchPaging()
  const [editing, setEditing] = useState(null)
  // The confirmation that is open: { kind: 'suspend' | 'remove' | 'history', member }.
  const [pending, setPending] = useState(null)
  const [dialogBusy, setDialogBusy] = useState(false)
  const [dialogError, setDialogError] = useState(null)
  // The member whose button is waiting for the backend (reactivate, or checking whether removal is allowed).
  const [busyId, setBusyId] = useState(null)
  // The result of the last change, shown and announced above the list.
  const [outcome, setOutcome] = useState(null)
  const outcomeRef = useRef(null)
  const [focusOutcome, setFocusOutcome] = useState(0)
  useEffect(() => {
    if (focusOutcome) outcomeRef.current?.focus()
  }, [focusOutcome])

  const params = { q: settledQuery, page, page_size: PAGE_SIZE }
  const { data, error, loading, reload } = useApiResource(
    (signal) => listMembers(params, { signal }),
    JSON.stringify(params),
  )
  const members = data?.items ?? []

  const report = (text, tone = 'success', moveFocus = false) => {
    setOutcome({ text, tone })
    if (moveFocus) setFocusOutcome((n) => n + 1)
  }

  const afterSave = (saved, isNew) => {
    report(isNew ? `Added ${saved.full_name} to the directory.` : `Saved the changes to ${saved.full_name}.`)
    reload()
  }

  const toggleStatus = async (member) => {
    setOutcome(null)
    if (member.status === 'active') {
      setDialogError(null)
      setPending({ kind: 'suspend', member })
      return
    }
    setBusyId(member.member_id)
    try {
      const saved = await updateMember(member.member_id, { status: 'active' })
      report(`Reactivated ${saved.full_name}. ${saved.first_name} can borrow books again.`)
      reload()
    } catch (err) {
      report(err.message, 'error')
    } finally {
      setBusyId(null)
    }
  }

  // Removal is offered only when the backend says the member can be deleted
  // (MemberDetail.deletable). Otherwise the reason is shown, with "Suspend
  // instead" for an active member.
  const startRemove = async (member) => {
    setOutcome(null)
    setDialogError(null)
    setBusyId(member.member_id)
    try {
      const detail = await getMember(member.member_id)
      setPending({ kind: detail.deletable ? 'remove' : 'history', member: detail })
    } catch (err) {
      report(err.message, 'error')
      if (err.status === 404) reload()
    } finally {
      setBusyId(null)
    }
  }

  const closeDialog = () => {
    setPending(null)
    setDialogError(null)
  }

  const confirmDialog = async () => {
    const { kind, member } = pending
    setDialogBusy(true)
    setDialogError(null)
    try {
      if (kind === 'remove') {
        await removeMember(member.member_id)
        setPending(null)
        report(`Removed ${member.full_name} from the directory.`, 'success', true)
      } else {
        const saved = await updateMember(member.member_id, { status: 'suspended' })
        setPending(null)
        report(`Suspended ${saved.full_name}. ${saved.first_name} cannot borrow books until reactivated, and can still return them.`)
      }
      reload()
    } catch (err) {
      if (err.code === 'member_has_loan_history') {
        // The member borrowed a book since the check: explain, and offer to suspend.
        setPending({ kind: 'history', member })
      }
      setDialogError(err.message)
      if (err.status === 404) reload()
    } finally {
      setDialogBusy(false)
    }
  }

  let dialog = { title: '', message: '', confirmLabel: 'Confirm', danger: false, onConfirm: confirmDialog }
  if (pending?.kind === 'suspend') {
    dialog = {
      title: `Suspend ${pending.member.full_name}?`,
      message: `${pending.member.first_name} will not be able to borrow books until reactivated. Books already on loan can still be returned.`,
      confirmLabel: 'Suspend',
      danger: false,
      onConfirm: confirmDialog,
    }
  } else if (pending?.kind === 'remove') {
    dialog = {
      title: `Remove ${pending.member.full_name}?`,
      message: `${pending.member.first_name} has never borrowed a book, so the record can be deleted. This cannot be undone.`,
      confirmLabel: 'Remove',
      danger: true,
      onConfirm: confirmDialog,
    }
  } else if (pending?.kind === 'history') {
    const active = pending.member.status === 'active'
    dialog = {
      title: `${pending.member.full_name} cannot be removed`,
      message: `${pending.member.first_name} has borrowed books before, so the library keeps the record and its loan history. ${active ? 'You can suspend the member instead: suspended members cannot borrow, and can still return books.' : 'The member is already suspended.'}`,
      confirmLabel: 'Suspend instead',
      danger: false,
      onConfirm: active ? confirmDialog : null,
    }
  }

  let body
  if (error) {
    body = <ErrorMessage title="Could not load the member directory" message={error.message} onRetry={reload} />
  } else if (!data) {
    body = <LoadingIndicator label="Loading members…" />
  } else if (data.total === 0) {
    body = settledQuery ? (
      <EmptyState
        icon="search"
        title="No matching members"
        message={`Nothing matches “${settledQuery}”. Try a different name or email.`}
      />
    ) : (
      <EmptyState icon="users" title="No members to show" message="No members have been registered yet." />
    )
  } else {
    body = (
      <div className={`list-region ${loading ? 'is-refreshing' : ''}`} aria-busy={loading}>
        <div className="member-grid">
          {members.map((m) => (
            <MemberCard
              key={m.member_id}
              member={m}
              onEdit={(member) => {
                setOutcome(null)
                setEditing(member)
              }}
              onToggleStatus={toggleStatus}
              onRemove={startRemove}
              busy={busyId === m.member_id}
            />
          ))}
        </div>
        <div className="list-footer">
          <p className="table-footnote" aria-live="polite">
            {describeRange({ page: data.page, pageSize: data.page_size, shown: members.length, total: data.total, noun: 'members' })}
          </p>
          <Pagination page={data.page} totalPages={data.total_pages} onChange={setPage} label="Member directory pages" />
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Members"
        description="The library member directory."
        actions={
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setOutcome(null)
              setEditing('new')
            }}
          >
            <Icon name="plus" size={16} />
            <span>Add member</span>
          </button>
        }
      />

      <div className={`workspace ${editing ? 'has-panel' : ''}`}>
        <section className="panel" aria-label="Member directory">
          <div className="toolbar">
            <SearchInput
              label="Search members"
              value={query}
              onChange={setQuery}
              placeholder="Search by name or email"
            />
            {loading && data && <span className="toolbar__status">Updating…</span>}
          </div>

          {outcome && (
            <div
              className={`notice ${outcome.tone === 'error' ? 'notice--error' : 'notice--success'}`}
              role={outcome.tone === 'error' ? 'alert' : 'status'}
              tabIndex={-1}
              ref={outcomeRef}
            >
              <Icon name={outcome.tone === 'error' ? 'info' : 'check'} />
              <p>{outcome.text}</p>
            </div>
          )}

          {body}
        </section>

        {editing && (
          <MemberForm
            key={editing === 'new' ? 'new' : editing.member_id}
            member={editing === 'new' ? null : editing}
            onClose={() => setEditing(null)}
            onSaved={afterSave}
          />
        )}
      </div>

      <ConfirmDialog
        open={!!pending}
        title={dialog.title}
        message={dialog.message}
        confirmLabel={dialog.confirmLabel}
        cancelLabel={dialog.onConfirm ? 'Cancel' : 'Close'}
        busyLabel="Saving…"
        danger={dialog.danger}
        busy={dialogBusy}
        error={dialogError}
        onConfirm={dialog.onConfirm}
        onCancel={closeDialog}
      />
    </>
  )
}

export default MembersPage
