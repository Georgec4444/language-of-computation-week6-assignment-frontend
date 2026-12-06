import { useState } from 'react'
import { useApiResource, useDebouncedValue } from '../hooks/useApiResource'

// Choose one record (a book or a member) by searching the backend.
//
// With 10,000 books a drop-down list is impossible, so the reader types and
// the backend answers with up to ten matches. Each match is an ordinary
// button, so the list works with the keyboard and a screen reader without a
// custom widget. The number of matches is announced politely. Once a record
// is chosen, the search is replaced by the choice and a "Change" button.
//
// search(q, signal) returns the backend's page ({ items, total }), or null
// when there is nothing to ask yet. describe(item) returns { title, detail }.
// name is the backend field the choice is sent as (book_id, member_id); a
// hidden input carries it so the form's field names match the backend.
function RecordPicker({
  id,
  name,
  label,
  hint,
  placeholder,
  noun,
  search,
  describe,
  getKey,
  selected,
  onSelect,
  error,
  disabled = false,
}) {
  const [query, setQuery] = useState('')
  const settled = useDebouncedValue(query.trim(), 300)
  const { data, error: loadError, loading } = useApiResource(
    (signal) => search(settled, signal),
    `${id}|${settled}`,
  )

  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  const items = data?.items ?? []

  let status = ''
  if (loadError) status = loadError.message
  else if (loading && settled) status = 'Searching…'
  else if (data && settled) status = data.total === 0 ? `No matching ${noun}s.` : `${data.total.toLocaleString('en-US')} matching ${data.total === 1 ? noun : `${noun}s`}${data.total > items.length ? `; showing the first ${items.length}` : ''}.`

  return (
    <div className={`field picker ${error ? 'has-error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input type="hidden" name={name} value={selected ? getKey(selected) : ''} />

      {selected ? (
        <div className="picker__selected">
          <div className="picker__choice" id={id}>
            <span className="picker__title">{describe(selected).title}</span>
            {describe(selected).detail && <span className="picker__detail">{describe(selected).detail}</span>}
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onSelect(null)}
            disabled={disabled}
            aria-label={`Change ${noun}: ${describe(selected).title}`}
          >
            Change
          </button>
        </div>
      ) : (
        <>
          <input
            id={id}
            type="search"
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            disabled={disabled}
          />
          <p className="picker__status" aria-live="polite">
            {status}
          </p>
          {items.length > 0 && (
            <ul className="picker__results" aria-label={`Matching ${noun}s`}>
              {items.map((item) => {
                const d = describe(item)
                return (
                  <li key={getKey(item)}>
                    <button type="button" className="picker__option" onClick={() => onSelect(item)} disabled={disabled}>
                      <span className="picker__title">{d.title}</span>
                      {d.detail && <span className="picker__detail">{d.detail}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </>
      )}

      {hint && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

export default RecordPicker
