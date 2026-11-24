import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import SubjectFinder from '../components/SubjectFinder'
import { COURSES, COURSE_LIST } from '../data/courses'
import { countSubjects } from '../lib/subjects'
import './Home.css'

// Plain descriptions drawn from the real subject lists in src/data/courses.js.
const ABOUT = {
  bcsit: 'Programming, databases and networks, with the management subjects around them.',
  bba: 'Management, accounting, marketing and finance, with business law and communication.',
}

const STEPS = [
  {
    title: 'Pick your course',
    body: 'Choose BCSIT or BBA. Each course has its own page.',
  },
  {
    title: 'Select your semester',
    body: 'Subjects are grouped by semester, from semester 1 to semester 8.',
  },
  {
    title: 'Find your subjects',
    body: 'Each semester lists its subjects with their course codes.',
  },
]

const RESOURCES = [
  {
    title: 'Notes',
    body: 'Study notes for each subject, organised by semester.',
  },
  {
    title: 'Past questions',
    body: 'Previous exam questions to practise with before your own exams.',
  },
  {
    title: 'Syllabus',
    body: 'The syllabus for each subject in BCSIT and BBA.',
  },
]

function Arrow() {
  return <span aria-hidden="true">&nbsp;→</span>
}

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 id="hero-title">
              Your degree, <span className="hero__mark">better organised.</span>
            </h1>
            <p className="hero__lede">
              Study materials, past questions and course resources in one place.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to={COURSES.bcsit.path}>
                Explore BCSIT
                <Arrow />
              </Link>
              <Link className="btn" to={COURSES.bba.path}>
                Explore BBA
                <Arrow />
              </Link>
            </div>
          </div>

          <SubjectFinder />
        </div>
      </section>

      <section
        id="courses"
        className="section section--courses"
        aria-labelledby="courses-title"
      >
        <div className="wrap">
          <h2 id="courses-title" className="section__title">
            Choose your course
          </h2>
          <p className="section__sub">
            Each course runs eight semesters. Pick one to see its subjects.
          </p>
          <ul className="course-list">
            {COURSE_LIST.map((c) => {
              const first = c.semesters[0]
              const shown = first.slice(0, 3).map(([, name]) => name)
              const more = first.length - shown.length
              const meta = `${c.semesters.length} semesters · ${countSubjects(c)} subjects`
              return (
                <li key={c.slug}>
                  <Link
                    to={c.path}
                    className={`course-row course-row--${c.slug}`}
                    aria-label={`${c.short}, ${c.field}. ${meta}.`}
                  >
                    <span className="course-row__number num" aria-hidden="true">
                      {c.number}
                    </span>
                    <span className="course-row__main">
                      <span className="course-row__name">{c.short}</span>
                      <span className="course-row__field">{c.field}</span>
                    </span>
                    <span className="course-row__info">
                      <span className="course-row__about">{ABOUT[c.slug]}</span>
                      <span className="course-row__meta num">{meta}</span>
                      <span className="course-row__first">
                        Semester 1: {shown.join(', ')}
                        {more > 0 && <> and {more} more</>}
                      </span>
                    </span>
                    <span className="course-row__go" aria-hidden="true">
                      <Icon name="arrow" size={22} />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section
        id="how-it-works"
        className="section"
        aria-labelledby="how-title"
      >
        <div className="wrap split">
          <h2 id="how-title" className="section__title">
            How it works
          </h2>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="steps__n num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="resources"
        className="section section--ruled"
        aria-labelledby="resources-title"
      >
        <div className="wrap split">
          <h2 id="resources-title" className="section__title">
            What you’ll find here
          </h2>
          <ul className="resources">
            {RESOURCES.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
