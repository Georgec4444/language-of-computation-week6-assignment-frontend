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

// The real state of the frontend-to-backend work. The progress bar below is
// calculated from this list, so it can never show more than is actually done.
const PROGRESS = [
  { label: 'React + Vite frontend set up', done: true },
  { label: 'Interface layout designed', done: true },
  { label: 'Backend cloned and running in Docker', done: true },
  { label: 'API reviewed from openapi.json', done: true },
  { label: 'Pages show real data from the API', done: true },
  { label: 'Add, edit, checkout, and return through the API', done: false },
]

function DashboardPage() {
  usePageTitle('Dashboard')
  const { data, error, reload } = useApiResource((signal) => getDashboard({ signal }), 'dashboard')

  const stepsDone = PROGRESS.filter((item) => item.done).length
  const stepsTotal = PROGRESS.length
  const percentDone = Math.round((stepsDone / stepsTotal) * 100)
  const progressText = `${stepsDone} of ${stepsTotal} steps complete`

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

        <section className="progress-card dash-card" aria-labelledby="progress-title">
          <div className="dash-card__header">
            <div className="section-card__icon">
              <Icon name="check" size={32} />
            </div>
            <div className="dash-card__heading">
              <h2 className="section-card__title" id="progress-title">
                Integration progress
              </h2>
              <p className="progress-card__subtitle">Frontend ↔ FastAPI backend</p>
            </div>
          </div>

          <div className="progress">
            {/* Completion text on the left, percentage on the far right,
                both directly above the bar. */}
            <div className="progress__summary">
              <span className="progress__text">{progressText}</span>
              {/* A visual repeat of the sentence beside it, which is what
                  screen readers are given. */}
              <span className="progress__percent" aria-hidden="true">
                {percentDone}%
              </span>
            </div>
            <div
              className="progress__track"
              role="progressbar"
              aria-labelledby="progress-title"
              aria-valuemin={0}
              aria-valuemax={stepsTotal}
              aria-valuenow={stepsDone}
              aria-valuetext={progressText}
            >
              <div className="progress__fill" style={{ width: `${percentDone}%` }} />
            </div>
          </div>

          <ul className="checklist">
            {PROGRESS.map((item) => (
              <li key={item.label} className={item.done ? 'is-done' : ''}>
                <Icon name={item.done ? 'check' : 'circle'} size={16} />
                {/* The icon and color show the status visually; this says it
                    in words for screen-reader users. */}
                <span>
                  <span className="visually-hidden">{item.done ? 'Done: ' : 'Not done yet: '}</span>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default DashboardPage
