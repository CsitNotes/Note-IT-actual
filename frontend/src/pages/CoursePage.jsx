import { Link, useParams, useSearchParams } from 'react-router-dom'
import { COURSES } from '../data/courses'
import { countSubjects } from '../lib/subjects'
import NotFound from './NotFound'
import './CoursePage.css'

export default function CoursePage() {
  const { slug } = useParams()
  const course = Object.hasOwn(COURSES, slug) ? COURSES[slug] : null
  const [params, setParams] = useSearchParams()

  if (!course) return <NotFound />

  const total = course.semesters.length
  const requested = Number.parseInt(params.get('sem'), 10)
  const sem = requested >= 1 && requested <= total ? requested : 1
  const subjects = course.semesters[sem - 1]

  return (
    <article className={`course course--${course.slug}`}>
      <header className="course__head">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="course__crumbs">
            <Link to="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link to="/#courses">Courses</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{course.short}</span>
          </nav>
          <h1>{course.short}</h1>
          <p>
            {course.fullName}
          </p>
          <p className="course__meta num">
            {total} semesters · {countSubjects(course)} subjects
          </p>
        </div>
      </header>

      <section className="wrap course__body" aria-labelledby="sem-title">
        <h2 id="sem-title">Choose a semester</h2>
        <div className="sem-picker" role="group" aria-label="Semester">
          {course.semesters.map((_, i) => (
            <button
              key={i}
              type="button"
              className="sem-picker__btn num"
              aria-pressed={sem === i + 1}
              onClick={() => setParams({ sem: String(i + 1) }, { replace: true })}
            >
              <span className="sem-picker__full">Semester {i + 1}</span>
              <span className="sem-picker__short" aria-hidden="true">
                {i + 1}
              </span>
            </button>
          ))}
        </div>

        <h3 className="course__sem-heading">
          Semester {sem}
          <span className="course__count">
            {subjects.length} subjects
          </span>
        </h3>
        <ul className="subjects">
          {subjects.map(([code, name]) => (
            <li key={code + name}>
              <span className="subjects__code num">{code}</span>
              <span className="subjects__name">{name}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
