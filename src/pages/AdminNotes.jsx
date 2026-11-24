import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import NoteForm from '../components/NoteForm'
import { Notice } from '../components/forms/Fields'
import './AuthPage.css'

// The form renders only for a user the backend identified as an admin. Hiding the
// form is a convenience; the backend must still enforce the permission.
function Gate({ children }) {
  const { status, user, refresh } = useAuth()

  if (status === 'loading') {
    return (
      <div role="status" aria-label="Checking your access" className="auth__locked">
        <span className="skeleton" style={{ width: '100%', height: '3rem' }} />
        <span className="skeleton" style={{ width: '100%', height: '3rem' }} />
        <span className="skeleton" style={{ width: '60%', height: '3rem' }} />
      </div>
    )
  }

  if (status === 'unavailable') {
    return (
      <div className="auth__locked">
        <Notice tone="info" title="Admin tools are not available yet">
          Adding notes needs the accounts service, which is not connected to this site yet.
        </Notice>
        <Link className="btn" to="/">
          Go to home
        </Link>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="auth__locked">
        <Notice tone="error" title="We could not check your access">
          The server did not respond as expected. Try again.
        </Notice>
        <button type="button" className="btn btn--primary" onClick={refresh}>
          Try again
        </button>
      </div>
    )
  }

  if (status === 'signedOut') {
    return (
      <div className="auth__locked">
        <Notice tone="info" title="Sign in to continue">
          You need to sign in to add notes.
        </Notice>
        <Link className="btn btn--primary" to="/sign-in">
          Sign in
        </Link>
      </div>
    )
  }

  if (!user?.isAdmin) {
    return (
      <div className="auth__locked">
        <Notice tone="error" title="You do not have access">
          Only admins can add notes.
        </Notice>
        <Link className="btn" to="/">
          Go to home
        </Link>
      </div>
    )
  }

  return children
}

export default function AdminNotes() {
  return (
    <section className="wrap auth auth--wide">
      <h1>Add a note</h1>
      <p className="auth__lede">Upload a study resource for a subject.</p>
      <Gate>
        <NoteForm />
      </Gate>
    </section>
  )
}
