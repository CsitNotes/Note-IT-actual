import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

// Scrolls to #hash targets after route changes, or to the top of a new page.
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  const isAuthPage = pathname === '/sign-in' || pathname === '/sign-up'

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollManager />
      {!isAuthPage && <Header />}
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      {!isAuthPage && <Footer />}
    </>
  )
}
