import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../data/courses'
import { searchSubjects } from '../lib/subjects'
import Icon from './Icon'
import { semesterPath } from '../lib/paths'
import './SubjectFinder.css'

const LIMIT = 8
const DEFAULT_ROWS = COURSES.bcsit.semesters[0].map(([code, name]) => ({
  key: `default-${code}`,
  code,
  name,
  course: COURSES.bcsit,
  semester: 1,
}))

// Searches the real BCSIT and BBA subject lists. Runs in the browser, no backend.
// compact: no heading and no default list. Shows results only once the user types.
export default function SubjectFinder({ compact = false }) {
  const [query, setQuery] = useState('')
  const inputId = useId()
  const statusId = useId()

  const searching = query.trim() !== ''
  const matches = searching ? searchSubjects(query) : []
  const rows = searching ? matches.slice(0, LIMIT) : compact ? [] : DEFAULT_ROWS

  let status = compact ? '' : 'Showing BCSIT semester 1.'
  if (searching) {
    status =
      matches.length === 0
        ? 'No subjects found.'
        : `${matches.length} ${matches.length === 1 ? 'subject' : 'subjects'} found.`
  }

  return (
    <section className={compact ? 'finder finder--compact' : 'finder'} aria-labelledby={`${inputId}-title`}>
      <span className="finder__tab" aria-hidden="true">
        Index
      </span>
      <h2 id={`${inputId}-title`} className={compact ? 'visually-hidden' : 'finder__title'}>
        Find a subject
      </h2>

      <div className="finder__search">
        <label htmlFor={inputId} className="visually-hidden">
          Search subjects by name or code
        </label>
        <span className="finder__icon">
          <Icon name="search" />
        </span>
        <input
          id={inputId}
          type="search"
          autoComplete="off"
          placeholder="Subject name or code"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-describedby={statusId}
        />
        {searching && (
          <button
            type="button"
            className="finder__clear"
            onClick={() => setQuery('')}
            aria-label="Clear search"
          >
            <Icon name="close" size={18} />
          </button>
        )}
      </div>

      <div className={compact && (searching || status) ? 'finder__results' : undefined}>
        <p id={statusId} className={status ? 'finder__status' : 'visually-hidden'} role="status">
          {status}
        </p>

        {rows.length > 0 ? (
          <ul className="finder__list">
            {rows.map((s) => (
              <li key={s.key}>
                <Link to={semesterPath(s.course.path, s.semester)}>
                  <span className="finder__code num">{s.code}</span>
                  <span className="finder__name">{s.name}</span>
                  <span className="finder__where num">
                    {s.course.short} · Sem {s.semester}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : searching ? (
          <div className="finder__empty">
            <p>No subject matches “{query.trim()}”. Check the spelling or try the subject code.</p>
            <button type="button" className="btn" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        ) : null}

        {matches.length > LIMIT && (
          <p className="finder__more">
            Showing the first {LIMIT}. Type more to narrow the results.
          </p>
        )}
      </div>
    </section>
  )
}
