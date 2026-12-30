import { Link } from 'react-router-dom'
import { COURSE_LIST } from '../data/courses'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <Link to="/" className="brand brand--light" aria-label="Note-IT home">
            <img src="/logo.svg" alt="" width="32" height="32" />
            <span>Note-IT</span>
          </Link>
          <p>Study material for Pokhara University BCSIT and BBA students.</p>
        </div>

        <nav aria-labelledby="footer-courses">
          <h2 id="footer-courses">Courses</h2>
          <ul>
            {COURSE_LIST.map((c) => (
              <li key={c.slug}>
                <Link to={c.path}>{c.short}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore">Explore</h2>
          <ul>
            <li>
              <Link to="/#resources">Resources</Link>
            </li>
            <li>
              <Link to="/#how-it-works">How it works</Link>
            </li>
            <li>
              <Link to="/feedback">Feedback</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="wrap site-footer__legal">
        <p>© 2026 Note-IT</p>
      </div>
    </footer>
  )
}
