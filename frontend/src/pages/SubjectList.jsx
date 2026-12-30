import { Link, useParams } from 'react-router-dom'
import { getSemester } from '../api/catalog'
import { NotFoundError } from '../api/errors'
import Breadcrumb from '../components/Breadcrumb'
import CatalogState from '../components/CatalogState'
import Icon from '../components/Icon'
import NotFound from './NotFound'
import { semesterPath, subjectPath } from '../lib/paths'
import { useAsync } from '../lib/useAsync'
import './Catalog.css'

function Loading() {
  return (
    <ul className="subject-list" role="status" aria-label="Loading subjects">
      {[0, 1, 2, 3, 4].map((i) => (
        <li key={i} className="subject-row subject-row--loading">
          <span className="skeleton" style={{ width: '5rem', height: '1.25rem' }} />
          <span className="skeleton" style={{ width: '60%', height: '1.25rem' }} />
        </li>
      ))}
    </ul>
  )
}

export default function SubjectList() {
  const { slug, number } = useParams()
  const state = useAsync(getSemester, slug, number)
  const sem = state.status === 'ready' ? state.data : null

  if (state.status === 'error' && state.error instanceof NotFoundError) return <NotFound />

  return (
    <div className={`catalog catalog--${slug}`}>
      <header className="catalog__head">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Courses', to: '/courses' },
              { label: sem?.course.short ?? slug.toUpperCase(), to: `/courses/${slug}` },
              { label: `Semester ${number}` },
            ]}
          />
          <h1 className="catalog__title">Semester {number}</h1>
          {sem && (
            <>
              <p>{sem.course.fullName}</p>
              <p className="catalog__meta num">{sem.subjects.length} subjects</p>
            </>
          )}
        </div>
      </header>

      <section className="wrap catalog__body" aria-label="Subjects">
        {sem && (
          <nav aria-label="Semesters" className="sem-switch">
            <ul>
              {Array.from({ length: sem.semesterCount }, (_, i) => i + 1).map((n) => (
                <li key={n}>
                  <Link
                    to={semesterPath(sem.course.path, n)}
                    className="sem-switch__link num"
                    aria-current={n === sem.number ? 'page' : undefined}
                    aria-label={`Semester ${n}`}
                  >
                    {n}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <CatalogState state={state} loading={<Loading />} title="Could not load the subjects" />

        {sem && sem.subjects.length === 0 && <p>No subjects are listed for this semester yet.</p>}
        {sem && sem.subjects.length > 0 && (
          <ul className="subject-list">
            {sem.subjects.map((s, i) => (
              <li key={s.id} className="subject-row" style={{ '--i': Math.min(i, 10) }}>
                <Link className="subject-row__link" to={subjectPath(sem.course.path, sem.number, s.id)}>
                  <span className="subject-row__code num">{s.code}</span>
                  <span className="subject-row__text">
                    <span className="subject-row__name">{s.name}</span>
                    {s.description && <span className="subject-row__desc">{s.description}</span>}
                  </span>
                  <span className="subject-row__go" aria-hidden="true">
                    <Icon name="arrow" size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {sem && (
          <nav aria-label="Next and previous semester" className="sem-step">
            {sem.number > 1 ? (
              <Link to={semesterPath(sem.course.path, sem.number - 1)} className="btn">
                <span className="sem-step__back" aria-hidden="true">
                  <Icon name="arrow" size={18} />
                </span>
                Semester {sem.number - 1}
              </Link>
            ) : (
              <span />
            )}
            {sem.number < sem.semesterCount && (
              <Link to={semesterPath(sem.course.path, sem.number + 1)} className="btn">
                Semester {sem.number + 1}
                <Icon name="arrow" size={18} />
              </Link>
            )}
          </nav>
        )}
      </section>
    </div>
  )
}
