import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import LoadingIndicator from './components/LoadingIndicator'
import BooksPage from './pages/BooksPage'
import DashboardPage from './pages/DashboardPage'
import LoansPage from './pages/LoansPage'
import MembersPage from './pages/MembersPage'
import NotFoundPage from './pages/NotFoundPage'

// Development review only: a page that shows the reusable loading, error,
// empty, and confirmation pieces. import.meta.env.DEV is false in a
// production build, so the page and its code are left out of it entirely.
const ComponentPreviewPage = import.meta.env.DEV
  ? lazy(() => import('./pages/ComponentPreviewPage'))
  : null

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="books" element={<BooksPage />} />
        <Route path="members" element={<MembersPage />} />
        <Route path="loans" element={<LoansPage />} />
        {ComponentPreviewPage && (
          <Route
            path="preview/components"
            element={
              <Suspense fallback={<LoadingIndicator />}>
                <ComponentPreviewPage />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
