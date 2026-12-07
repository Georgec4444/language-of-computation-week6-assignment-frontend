import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import BackendStatus from './BackendStatus'
import Icon from './Icon'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/books', label: 'Books', icon: 'book' },
  { to: '/members', label: 'Members', icon: 'users' },
  { to: '/loans', label: 'Loans', icon: 'loan' },
]

function Layout() {
  const [navOpen, setNavOpen] = useState(false)
  const sidebarRef = useRef(null)
  const menuButtonRef = useRef(null)
  const mainRef = useRef(null)
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  // Start each newly opened page at the top. Back/Forward ("POP") is left
  // alone so the browser can restore where the reader was.
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  // While the mobile menu is open: move keyboard focus into it, and let
  // Escape close it and hand focus back to the menu button.
  useEffect(() => {
    if (!navOpen) return undefined
    const sidebar = sidebarRef.current
    const target = sidebar?.querySelector('.nav__link.active') ?? sidebar?.querySelector('.nav__link')
    target?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setNavOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [navOpen])

  return (
    <div className={`shell ${navOpen ? 'nav-open' : ''}`}>
      {/* First Tab stop on every page. Hidden until focused. Lets keyboard
          users jump past the navigation straight to the page content. */}
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault()
          mainRef.current?.focus()
        }}
      >
        Skip to main content
      </a>

      <aside className="sidebar" id="primary-nav" ref={sidebarRef}>
        <div className="brand">
          <div className="brand__mark" aria-hidden="true">
            <Icon name="book" size={20} />
          </div>
          <div>
            <div className="brand__name">Library</div>
            <div className="brand__sub">MSAI-5523 · Module 6</div>
          </div>
        </div>

        <nav aria-label="Main">
          <ul className="nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className="nav__link"
                  onClick={() => setNavOpen(false)}
                >
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Attribution for the book data, as its license (CC BY-SA 4.0) asks.
            Source: the backend's README, "Data license and attribution". */}
        <div className="sidebar__footer">
          <p>Book data: goodbooks-10k</p>
          <p className="sidebar__footer-muted">Zygmunt Zając, CC BY-SA 4.0</p>
        </div>
      </aside>

      <button
        type="button"
        className="scrim"
        aria-label="Close navigation"
        tabIndex={-1}
        onClick={() => setNavOpen(false)}
      />

      <div className="main">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn topbar__menu"
            ref={menuButtonRef}
            aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={navOpen}
            aria-controls="primary-nav"
            onClick={() => setNavOpen((open) => !open)}
          >
            <Icon name={navOpen ? 'close' : 'menu'} size={20} />
          </button>
          <span className="topbar__title">Library Application</span>
          <BackendStatus />
        </header>

        <main className="content" id="main-content" ref={mainRef} tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
