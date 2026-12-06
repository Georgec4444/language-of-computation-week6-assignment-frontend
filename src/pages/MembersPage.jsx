import { useState } from 'react'
import { listMembers } from '../api/library'
import DisabledAction, { DisabledActionsNote } from '../components/DisabledAction'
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

// Field names follow the backend's MemberCreate and MemberUpdate schemas.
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

function MemberForm({ member, onClose }) {
  const [values, setValues] = useState(() => toFormValues(member))
  const update = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }))

  return (
    <FormPanel
      title={member ? 'Edit member' : 'Add a member'}
      subtitle={member ? member.full_name : 'Register a new library member.'}
      submitLabel={member ? 'Save changes' : 'Add member'}
      onClose={onClose}
    >
      <FormField label="First name" id="member-first-name">
        <input id="member-first-name" name="first_name" className="input" value={values.first_name} onChange={update('first_name')} autoComplete="off" />
      </FormField>
      <FormField label="Last name" id="member-last-name">
        <input id="member-last-name" name="last_name" className="input" value={values.last_name} onChange={update('last_name')} autoComplete="off" />
      </FormField>
      <FormField label="Email" id="member-email">
        <input id="member-email" name="email" type="email" className="input" value={values.email} onChange={update('email')} autoComplete="off" />
      </FormField>
      <FormField label="Phone" id="member-phone" hint="Optional.">
        <input id="member-phone" name="phone" type="tel" className="input" value={values.phone} onChange={update('phone')} autoComplete="off" />
      </FormField>
    </FormPanel>
  )
}

function MemberCard({ member, onEdit }) {
  const status = STATUS[member.status] ?? { label: member.status, tone: 'neutral' }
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
        >
          <Icon name="edit" size={16} />
          <span>Edit</span>
        </button>
        <DisabledAction icon="trash" label="Remove" subject={member.full_name} />
      </div>
    </article>
  )
}

function MembersPage() {
  usePageTitle('Members')
  const { query, setQuery, settledQuery, page, setPage } = useSearchPaging()
  const [editing, setEditing] = useState(null)

  const params = { q: settledQuery, page, page_size: PAGE_SIZE }
  const { data, error, loading, reload } = useApiResource(
    (signal) => listMembers(params, { signal }),
    JSON.stringify(params),
  )
  const members = data?.items ?? []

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
            <MemberCard key={m.member_id} member={m} onEdit={setEditing} />
          ))}
        </div>
        <div className="list-footer">
          <p className="table-footnote" aria-live="polite">
            {describeRange({ page: data.page, pageSize: data.page_size, shown: members.length, total: data.total, noun: 'members' })}
          </p>
          <Pagination page={data.page} totalPages={data.total_pages} onChange={setPage} label="Member directory pages" />
        </div>
        <DisabledActionsNote action="Remove" />
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Members"
        description="The library member directory."
        actions={
          <button type="button" className="btn btn--primary" onClick={() => setEditing('new')}>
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
          {body}
        </section>

        {editing && (
          <MemberForm
            key={editing === 'new' ? 'new' : editing.member_id}
            member={editing === 'new' ? null : editing}
            onClose={() => setEditing(null)}
          />
        )}
      </div>
    </>
  )
}

export default MembersPage
