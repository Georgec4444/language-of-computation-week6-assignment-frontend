const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const numberFormatter = new Intl.NumberFormat('en-US')

// Formats a 'YYYY-MM-DD' string as a local date (avoids UTC off-by-one).
export function formatDate(value) {
  if (!value) return '—'
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return value
  return dateFormatter.format(new Date(y, m - 1, d))
}

// The backend sends publication_year as a whole number: negative means BCE,
// null means unknown (finding B4, docs/openapi-473c12f.json).
export function formatYear(year) {
  if (year === null || year === undefined || year === '') return 'Unknown'
  const n = Number(year)
  if (!Number.isFinite(n)) return String(year)
  return n < 0 ? `${Math.abs(n)} BCE` : String(n)
}

export function formatNumber(value) {
  return value === null || value === undefined ? '—' : numberFormatter.format(value)
}

// "Showing 26–50 of 10,000 books" for one page of a list the backend pages.
// noun is plural ("books"); one result uses the singular ("1 book").
export function describeRange({ page, pageSize, shown, total, noun }) {
  if (!total) return `No ${noun}`
  const label = total === 1 ? noun.replace(/s$/, '') : noun
  const first = (page - 1) * pageSize + 1
  const last = first + shown - 1
  if (shown === 0) return `${numberFormatter.format(total)} ${label} in total`
  const range = first === last ? numberFormatter.format(first) : `${numberFormatter.format(first)}–${numberFormatter.format(last)}`
  return `Showing ${range} of ${numberFormatter.format(total)} ${label}`
}

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}
