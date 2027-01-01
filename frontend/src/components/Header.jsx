import { useEffect, useId, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import './Header.css'

const NAV = [
  { label: 'Courses', to: '/courses' },
  { label: 'Resources', to: '/#resources' },
  { label: 'About', to: '/#how-it-works' },
  { label: 'Feedback', to: '/feedback' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const { pathname, hash } = useLocation()
  const { status, user, logout } = useAuth()
  const [signingOut, setSigningOut] = useState(false)

  async function handleLogout() {
    setSigningOut(true)
    await logout()
    setSigningOut(false)
    setOpen(false)
  }

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap site-header__bar">
        <Link to="/" className="brand" aria-label="Note-IT home">
          <img src="/logo.svg" alt="" width="32" height="32" />
          <span>Note-IT</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          id={menuId}
          className="site-nav"
          data-open={open}
          aria-label="Main"
          onClick={(e) => {
            // Close the mobile menu after choosing a link.
            if (e.target.closest('a')) setOpen(false)
          }}
        >
          <ul>
            {NAV.map((item) => {
              const active =
                (item.to === '/courses' && pathname.startsWith('/courses')) ||
                (item.to === '/#resources' && pathname === '/' && hash === '#resources') ||
                (item.to === '/#how-it-works' && pathname === '/' && hash === '#how-it-works') ||
                (item.to === '/feedback' && pathname === '/feedback')
              return (
                <li key={item.label}>
                  <Link to={item.to} aria-current={active ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <ul className="site-nav__account" aria-label="Account">
            {status === 'loading' && (
              <li>
                <span
                  className="skeleton"
                  role="status"
                  aria-label="Checking sign-in"
                  style={{ width: '9rem', height: '2.75rem' }}
                />
              </li>
            )}
            {status === 'signedIn' && (
              <>
                <li>
                  <Link to="/dashboard">My shelf</Link>
                </li>
                {user?.isAdmin && (
                  <li>
                    <Link to="/admin/notes">Add a note</Link>
                  </li>
                )}
                {user?.username && (
                  <li>
                    <span className="site-nav__user">
                      <span className="visually-hidden">Signed in as </span>
                      {user.username}
                    </span>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    className="site-nav__signout"
                    onClick={handleLogout}
                    disabled={signingOut}
                  >
                    {signingOut ? 'Signing out…' : 'Sign out'}
                  </button>
                </li>
              </>
            )}
            {status !== 'loading' && status !== 'signedIn' && (
              <>
                {pathname !== '/sign-in' && (
                  <li>
                    <Link to="/sign-in">Sign in</Link>
                  </li>
                )}
                {pathname !== '/sign-up' && (
                  <li>
                    <Link className="btn site-nav__cta" to="/sign-up">
                      Sign up
                    </Link>
                  </li>
                )}
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}
