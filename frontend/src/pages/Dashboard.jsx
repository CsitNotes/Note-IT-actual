import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getSemester } from '../api/catalog'
import { useAuth } from '../auth/useAuth'
import CatalogState from '../components/CatalogState'
import SubjectFinder from '../components/SubjectFinder'
import { COURSES, COURSE_LIST } from '../data/courses'
import { coverArt, coverTone } from '../lib/coverArt'
import { subjectPath } from '../lib/paths'
import { useAsync } from '../lib/useAsync'
import './Dashboard.css'

const STORAGE_KEY = 'noteit:shelf'

// The last shelf the student opened, kept in this browser only.
function readShelf() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

function saveShelf(shelf) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shelf))
  } catch {
    // Storage can be blocked. The shelf still works, it is just not remembered.
  }
}

function Sidebar() {
  const { user, logout } = useAuth()
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    setSigningOut(true)
    await logout()
  }

  return (
    <nav className="shelf__nav" aria-label="Main">
      <Link to="/" className="shelf__brand" aria-label="Note-IT home">
        <img src="/logo.svg" alt="" width="34" height="34" />
        <span>Note-IT</span>
      </Link>
      <Link to="/dashboard" aria-current="page">
        My shelf
      </Link>
      <Link to="/courses">All courses</Link>
      <Link to="/feedback">Feedback</Link>
      {user?.isAdmin && <Link to="/admin/notes">Add a note</Link>}
      <div className="shelf__account">
        {user?.username && <p className="shelf__user">{user.username}</p>}
        <button type="button" onClick={handleSignOut} disabled={signingOut}>
          {signingOut ? 'Signing out…' : 'Sign out'}
        </button>
      </div>
    </nav>
  )
}

function Books({ slug, number }) {
  const state = useAsync(getSemester, slug, number)
  const data = state.status === 'ready' ? state.data : null

  return (
    <>
      <CatalogState
        state={state}
        title="Could not load your shelf"
        loading={
          <ul className="shelf__books" role="status" aria-label="Loading subjects">
            {[0, 1, 2, 3, 4].map((i) => (
              <li key={i}>
                <span className="skeleton shelf__book-skeleton" />
              </li>
            ))}
          </ul>
        }
      />
      {data && data.subjects.length === 0 && (
        <div className="shelf__empty">
          <p>No subjects are listed for this semester yet.</p>
          <Link className="btn btn--primary" to="/courses">
            Browse all courses
          </Link>
        </div>
      )}
      {data && data.subjects.length > 0 && (
        <ul className="shelf__books">
          {data.subjects.map((s) => (
            <li key={s.id}>
              <Link
                className={`book book--${coverTone(s.code)}`}
                to={subjectPath(data.course.path, data.number, s.id)}
              >
                <span className="book__name">{s.name}</span>
                <img className="book__art" src={coverArt(s.code)} alt="" />
                <span className="book__code num">{s.code}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default function Dashboard() {
  const [params, setParams] = useSearchParams()
  const saved = readShelf()

  const wantedSlug = params.get('course') ?? saved.course
  const slug = Object.hasOwn(COURSES, wantedSlug) ? wantedSlug : COURSE_LIST[0].slug
  const course = COURSES[slug]
  const wanted = Number(params.get('semester') ?? saved.semester)
  const number = Number.isInteger(wanted) && wanted >= 1 && wanted <= course.semesters.length ? wanted : 1

  useEffect(() => {
    saveShelf({ course: slug, semester: number })
  }, [slug, number])

  const open = (nextSlug, nextNumber) =>
    setParams({ course: nextSlug, semester: String(nextNumber) }, { replace: true })

  return (
    <div className="shelf">
      <Sidebar />
      <div className="shelf__main">
        <header className="shelf__head">
          <div>
            <h1>
              {course.short} semester {number}
            </h1>
            <p>{course.fullName}</p>
          </div>
          <SubjectFinder compact />
        </header>

        <div className="shelf__pickers">
          <div className="shelf__seg" role="group" aria-label="Course">
            {COURSE_LIST.map((c) => (
              <button key={c.slug} type="button" aria-pressed={c.slug === slug} onClick={() => open(c.slug, number)}>
                {c.short}
              </button>
            ))}
          </div>
          <div className="shelf__seg shelf__seg--wide" role="group" aria-label="Semester">
            {course.semesters.map((_, i) => (
              <button key={i + 1} type="button" aria-pressed={i + 1 === number} onClick={() => open(slug, i + 1)}>
                Sem {i + 1}
              </button>
            ))}
          </div>
        </div>

        <Books slug={slug} number={number} />
      </div>
    </div>
  )
}
