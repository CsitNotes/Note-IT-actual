import { Link, Navigate, useLocation } from 'react-router-dom'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from './useAuth'

// Wraps a page that needs an account. Visitors who are signed out go to sign in
// and come back to the page they asked for after signing in.
export default function RequireAuth({ children }) {
  const { status, refresh } = useAuth()
  const location = useLocation()

  if (status === 'loading' || status === 'unavailable') {
    return (
      <section className="wrap auth" role="status" aria-label="Checking sign-in">
        <span className="skeleton" style={{ display: 'block', width: '100%', maxWidth: '22rem', height: '3rem' }} />
        <span className="skeleton" style={{ display: 'block', width: '72%', maxWidth: '18rem', height: '1.5rem', marginTop: '1rem' }} />
      </section>
    )
  }

  if (status === 'error') {
    return (
      <StatusMessage
        title="We could not check your sign-in"
        actions={
          <>
            <button type="button" className="btn btn--primary" onClick={refresh}>
              Try again
            </button>
            <Link className="btn" to="/">
              Go to home
            </Link>
          </>
        }
      >
        The server did not answer as expected. Check your connection and try again.
      </StatusMessage>
    )
  }

  if (status !== 'signedIn') {
    return (
      <Navigate
        to="/sign-in"
        replace
        state={{ from: `${location.pathname}${location.search}${location.hash}` }}
      />
    )
  }

  return children
}
