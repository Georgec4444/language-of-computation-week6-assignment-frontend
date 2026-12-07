import { Link } from 'react-router-dom'
import { getDashboard } from '../api/library'
import ErrorMessage from '../components/ErrorMessage'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import { useApiResource } from '../hooks/useApiResource'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatDate, formatNumber } from '../utils/format'

// The four cards read GET /api/dashboard (docs/openapi-473c12f.json, Dashboard).
// While the answer is on its way, or if it fails, a card shows a dash, never a
// made-up number.
const STATS = [
  {
    label: 'Books in catalog',
    icon: 'book',
    value: (d) => d.books.titles,
    detail: (d) => `${formatNumber(d.books.available_copies)} of ${formatNumber(d.books.copies)} copies available`,
  },
  {
    label: 'Registered members',
    icon: 'users',
    value: (d) => d.members.total,
    detail: (d) => `${formatNumber(d.members.active)} active, ${formatNumber(d.members.suspended)} suspended`,
  },
  {
    label: 'Active loans',
    icon: 'loan',
    value: (d) => d.loans.active,
    detail: (d) => `${formatNumber(d.loans.due_soon)} due soon`,
  },
  {
    label: 'Overdue loans',
    icon: 'info',
    value: (d) => d.loans.overdue,
    detail: (d) => `As of ${formatDate(d.as_of)}`,
  },
]

const SECTIONS = [
  {
    to: '/books',
    icon: 'book',
    title: 'Books',
    text: 'Browse the catalog, search titles and authors, and manage book records.',
  },
  {
    to: '/members',
    icon: 'users',
    title: 'Members',
    text: 'View the member directory and manage library member details.',
  },
  {
    to: '/loans',
    icon: 'loan',
    title: 'Loans',
    text: 'Track checkouts, due dates, and return status across the library.',
  },
]

function DashboardPage() {
  usePageTitle('Dashboard')
  const { data, error, reload } = useApiResource((signal) => getDashboard({ signal }), 'dashboard')

  return (
    <div className="dashboard">
      <div className="dashboard__hero">
        <PageHeader
          title="Dashboard"
          description="An overview of the library's books, members, and loans."
        />
      </div>

      {error && (
        <ErrorMessage title="Could not load the library summary" message={error.message} onRetry={reload} />
      )}

      <section className="stats" aria-label="Library summary" aria-busy={!data && !error}>
        {STATS.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-card__icon">
              <Icon name={stat.icon} size={28} />
            </div>
            <div>
              <div className={`stat-card__value ${data ? '' : 'is-placeholder'}`}>
                {data ? formatNumber(stat.value(data)) : '—'}
              </div>
              <div className="stat-card__label">{stat.label}</div>
              {data ? (
                <div className="stat-card__detail">{stat.detail(data)}</div>
              ) : (
                <div className="stat-card__hint">{error ? 'Not available' : 'Loading…'}</div>
              )}
            </div>
          </div>
        ))}
      </section>

      <div className="dashboard__grid">
        {SECTIONS.map((s) => (
          <Link key={s.to} to={s.to} className="section-card dash-card">
            <div className="dash-card__header">
              <div className="section-card__icon">
                <Icon name={s.icon} size={32} />
              </div>
              <h2 className="section-card__title">{s.title}</h2>
            </div>
            <p className="section-card__text">{s.text}</p>
            <span className="section-card__link">
              Open {s.title.toLowerCase()} <Icon name="arrowRight" size={18} />
            </span>
          </Link>
        ))}

      </div>
    </div>
  )
}

export default DashboardPage
