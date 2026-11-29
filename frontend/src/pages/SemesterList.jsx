import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { getCourse } from '../api/catalog'
import { NotFoundError } from '../api/errors'
import Breadcrumb from '../components/Breadcrumb'
import CatalogState from '../components/CatalogState'
import Icon from '../components/Icon'
import NotFound from './NotFound'
import { semesterPath } from '../lib/paths'
import { useAsync } from '../lib/useAsync'
import './Catalog.css'

function names(list = []) {
  const shown = list.slice(0, 3).join(', ')
  return list.length > 3 ? `${shown} and ${list.length - 3} more` : shown
}

function Loading() {
  return (
    <ul className="sem-cards" role="status" aria-label="Loading semesters">
      {[0, 1, 2, 3].map((i) => (
        <li key={i} className="sem-card sem-card--loading">
          <span className="skeleton" style={{ width: '50%', height: '1.75rem' }} />
          <span className="skeleton" style={{ width: '30%', height: '1rem' }} />
          <span className="skeleton" style={{ width: '90%', height: '1rem' }} />
        </li>
      ))}
    </ul>
  )
}

export default function SemesterList() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const state = useAsync(getCourse, slug)
  const course = state.status === 'ready' ? state.data : null

  if (state.status === 'error' && state.error instanceof NotFoundError) return <NotFound />

  // Old links used /courses/bcsit?sem=3. Send them to the semester page.
  const legacy = Number.parseInt(params.get('sem'), 10)
  if (legacy >= 1) return <Navigate to={semesterPath(`/courses/${slug}`, legacy)} replace />

  return (
    <div className={`catalog catalog--${slug}`}>
      <header className="catalog__head">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Courses', to: '/courses' },
              { label: course?.short ?? slug.toUpperCase() },
            ]}
          />
          <h1 className="catalog__title">{course?.short ?? ' '}</h1>
          {course && (
            <>
              <p>{course.fullName}</p>
              <p className="catalog__meta num">
                {course.semesterCount} semesters · {course.subjectCount} subjects
              </p>
            </>
          )}
        </div>
      </header>

      <section className="wrap catalog__body" aria-label="Semesters">
        <CatalogState state={state} loading={<Loading />} title="Could not load the semesters" />
        {course && (
          <>
            <h2 className="catalog__heading">Choose a semester</h2>
            <ul className="sem-cards">
              {course.semesters.map((sem, i) => (
                <li key={sem.number} className="sem-card" style={{ '--i': i }}>
                  <Link to={semesterPath(course.path, sem.number)}>
                    <span className="sem-card__title">Semester {sem.number}</span>
                    <span className="sem-card__count num">
                      {sem.subjectCount} subjects
                      {sem.noteCount != null && <> · {sem.noteCount} notes</>}
                    </span>
                    {sem.subjectNames && <span className="sem-card__names">{names(sem.subjectNames)}</span>}
                    <span className="sem-card__go" aria-hidden="true">
                      <Icon name="arrow" size={20} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  )
}
