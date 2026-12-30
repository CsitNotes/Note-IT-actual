import { useParams } from 'react-router-dom'
import { getSubject, isLocalData } from '../api/catalog'
import { NotFoundError } from '../api/errors'
import Breadcrumb from '../components/Breadcrumb'
import CatalogState from '../components/CatalogState'
import ResourceTabs from '../components/ResourceTabs'
import NotFound from './NotFound'
import { semesterPath } from '../lib/paths'
import { useAsync } from '../lib/useAsync'
import './Catalog.css'

function Loading() {
  return (
    <div role="status" aria-label="Loading subject" className="subject-page__loading">
      <span className="skeleton" style={{ width: '45%', height: '2rem' }} />
      <span className="skeleton" style={{ width: '85%', height: '1.25rem' }} />
      <span className="skeleton" style={{ width: '100%', height: '4rem' }} />
    </div>
  )
}

export default function SubjectPage() {
  const { slug, number, subjectId } = useParams()
  const state = useAsync(getSubject, slug, number, subjectId)

  if (state.status === 'error' && state.error instanceof NotFoundError) return <NotFound />

  const data = state.status === 'ready' ? state.data : null
  const { course, subject } = data ?? {}

  return (
    <div className={`catalog catalog--${slug}`}>
      <header className="catalog__head">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Courses', to: '/courses' },
              ...(course
                ? [
                    { label: course.short, to: course.path },
                    { label: `Semester ${data.number}`, to: semesterPath(course.path, data.number) },
                    { label: subject.code },
                  ]
                : [{ label: `Semester ${number}` }, { label: 'Subject' }]),
            ]}
          />
          {subject ? (
            <>
              <p className="catalog__meta num">{subject.code}</p>
              <h1 className="catalog__title subject-page__title">{subject.name}</h1>
              {subject.description && <p className="subject-page__desc">{subject.description}</p>}
            </>
          ) : (
            <h1 className="catalog__title">Subject</h1>
          )}
        </div>
      </header>

      <section className="wrap catalog__body" aria-label="Subject resources">
        <CatalogState state={state} loading={<Loading />} title="Could not load this subject" />
        {data && (
          <ResourceTabs
            subjectId={subject.id}
            subjectName={subject.name}
            backTo={semesterPath(course.path, data.number)}
          />
        )}
        {isLocalData && state.status === 'ready' && (
          <p className="subject-page__hint">
            Resource lists come from the live API. Course pages are currently using local course data.
          </p>
        )}
      </section>
    </div>
  )
}
