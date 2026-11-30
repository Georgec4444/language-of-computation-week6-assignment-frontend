import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import { usePageTitle } from '../hooks/usePageTitle'

function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <div className="panel">
      {/* headingLevel 1: this message is the page's only heading. */}
      <EmptyState icon="info" title="Page not found" message="That page doesn't exist." headingLevel={1}>
        <Link to="/" className="btn btn--primary">
          Back to dashboard
        </Link>
      </EmptyState>
    </div>
  )
}

export default NotFoundPage
