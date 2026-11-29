import { Link } from 'react-router-dom'
import { getCourses } from '../api/catalog'
import Breadcrumb from '../components/Breadcrumb'
import CatalogState from '../components/CatalogState'
import CountUp from '../components/CountUp'
import Icon from '../components/Icon'
import SubjectFinder from '../components/SubjectFinder'
import { useAsync } from '../lib/useAsync'
import './Catalog.css'

// Short description of each course, from the draft site's course details page.
// Page text, not backend data, so it stays here keyed by course slug.
const COPY = {
  bcsit: {
    about:
      'Programming, databases, networks, AI and software engineering, with management and communication subjects alongside.',
  },
  bba: {
    about:
      'Finance, marketing, human resources, economics and organisational strategy, with business law and communication.',
  },
}

function Loading() {
  return (
    <div className="course-cards" role="status" aria-label="Loading courses">
      {[0, 1].map((i) => (
        <div key={i} className="course-card course-card--loading">
          <span className="skeleton" style={{ width: '45%', height: '3rem' }} />
          <span className="skeleton" style={{ width: '70%', height: '1.25rem' }} />
          <span className="skeleton" style={{ width: '100%', height: '6rem' }} />
        </div>
      ))}
    </div>
  )
}

function CourseCard({ course, index }) {
  const { slug, short, field, fullName, path, semesterCount, subjectCount, firstSemesterNames = [] } = course
  const copy = COPY[slug]
  const years = semesterCount / 2
  const countDelay = 300 + index * 90

  return (
    <article
      className={`course-card course-card--${slug}`}
      aria-labelledby={`course-${slug}`}
      style={{ '--i': index }}
    >
      <h2 id={`course-${slug}`} className="course-card__name">
        {short}
      </h2>
      <p className="course-card__field">{field}</p>
      <p className="course-card__full">{fullName}</p>
      {copy && <p className="course-card__about">{copy.about}</p>}

      <dl className="course-card__stats num">
        <div className="course-card__stat">
          <dt>years</dt>
          <dd>
            <CountUp value={years} delay={countDelay} />
          </dd>
        </div>
        <div className="course-card__stat">
          <dt>semesters</dt>
          <dd>
            <CountUp value={semesterCount} delay={countDelay} />
          </dd>
        </div>
        <div className="course-card__stat">
          <dt>subjects</dt>
          <dd>
            <CountUp value={subjectCount} delay={countDelay} />
          </dd>
        </div>
      </dl>

      {firstSemesterNames.length > 0 && (
        <p className="course-card__start">
          Semester 1 starts with {firstSemesterNames.slice(0, 3).join(', ')}
          {firstSemesterNames.length > 3 && <> and {firstSemesterNames.length - 3} more</>}.
        </p>
      )}

      <Link className="btn btn--primary course-card__open" to={path}>
        Open {short}
        <span className="course-card__arrow">
          <Icon name="arrow" size={18} />
        </span>
      </Link>
    </article>
  )
}

export default function CourseList() {
  const state = useAsync(getCourses)
  const courses = state.status === 'ready' ? state.data : []

  return (
    <>
      <header className="catalog__head">
        <div className="wrap catalog__head-grid">
          <div>
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Courses' }]} />
            <h1>Courses</h1>
            <p className="catalog__lede">Search for a subject, or open a course to see its semesters.</p>
          </div>
          <SubjectFinder compact />
        </div>
      </header>

      <section className="wrap catalog__body" aria-label="Courses">
        <CatalogState state={state} loading={<Loading />} />
        {state.status === 'ready' && courses.length === 0 && (
          <p>No courses are listed yet. Check back soon.</p>
        )}
        {courses.length > 0 && (
          <div className="course-cards">
            {courses.map((c, i) => (
              <CourseCard key={c.slug} course={c} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
