import { Link } from 'react-router-dom'
import './AuthSplit.css'

function AuthPitch() {
  return (
    <aside className="auth-map__aside on-dark" aria-label="About Note-IT">
      <Link to="/" className="auth-map__brand">
        Note-IT
      </Link>
      <div className="auth-map__pitch">
        <p className="auth-map__tagline">Your whole programme, one page.</p>
        <p className="auth-map__caption">BCSIT and BBA, semesters 1 to 8.</p>
      </div>
    </aside>
  )
}

// Full-screen split layout for the sign in and sign up pages.
// `aside="end"` puts the form first on small screens, matching the sign up mockup.
export default function AuthSplit({ children, aside = 'start' }) {
  return (
    <div className={`auth-map auth-map--aside-${aside}`}>
      {aside === 'start' && <AuthPitch />}
      <div className="auth-map__panel">{children}</div>
      {aside === 'end' && <AuthPitch />}
    </div>
  )
}
