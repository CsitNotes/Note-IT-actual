import { Link } from 'react-router-dom'
import CourseRow from '../components/CourseRow'
import Icon from '../components/Icon'
import SubjectFinder from '../components/SubjectFinder'
import { COURSES, COURSE_LIST } from '../data/courses'
import { countSubjects } from '../lib/subjects'
import './Home.css'

const STEPS = [
  {
    title: 'Pick a programme',
    body: 'BCSIT and BBA have separate subject lists.',
  },
  {
    title: 'Open a semester',
    body: 'Each programme runs from semester 1 to semester 8.',
  },
  {
    title: 'Open the subject',
    body: 'Subject pages hold notes, syllabus and past questions.',
  },
]

const RESOURCES = [
  {
    title: 'Notes',
    body: 'Study notes for the subject.',
  },
  {
    title: 'Syllabus',
    body: 'The subject outline, kept alongside its notes and past questions.',
  },
  {
    title: 'Past questions',
    body: 'Previous exam questions to practise before your own exams.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1 id="hero-title">
              BCSIT and BBA study material,{' '}
              <span className="hero__mark">better organised.</span>
            </h1>
            <p className="hero__lede">
              Notes, syllabus and past questions for Pokhara University courses, with each subject
              on its own page.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to={COURSES.bcsit.path}>
                Open BCSIT
                <Icon name="arrow" size={18} />
              </Link>
              <Link className="btn" to={COURSES.bba.path}>
                Open BBA
                <Icon name="arrow" size={18} />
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
            BCSIT and BBA
          </h2>
          <p className="section__sub">
            Both programmes run for eight semesters. Open one to see its subject list.
          </p>
          <ul className="course-list">
            {COURSE_LIST.map((c) => (
              <li key={c.slug}>
                <CourseRow
                  course={{
                    slug: c.slug,
                    number: c.number,
                    short: c.short,
                    field: c.field,
                    path: c.path,
                    semesterCount: c.semesters.length,
                    subjectCount: countSubjects(c),
                    firstSemesterNames: c.semesters[0].map(([, name]) => name),
                  }}
                />
              </li>
            ))}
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
            How to find a subject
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
            What each subject page holds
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
