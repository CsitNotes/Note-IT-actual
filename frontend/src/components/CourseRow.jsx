import { Link } from 'react-router-dom'
import Icon from './Icon'
import './CourseRow.css'

// Plain descriptions of the two programmes. Not backend data.
const ABOUT = {
  bcsit: 'Programming, databases and networks, with the management subjects around them.',
  bba: 'Management, accounting, marketing and finance, with business law and communication.',
}

// One course as a large link row. `course` is a catalog summary (see api/catalog.js).
export default function CourseRow({ course }) {
  const { slug, number, short, field, path, semesterCount, subjectCount, firstSemesterNames } = course
  const meta = `${semesterCount} semesters · ${subjectCount} subjects`
  const shown = (firstSemesterNames ?? []).slice(0, 3)
  const more = (firstSemesterNames ?? []).length - shown.length

  return (
    <Link
      to={path}
      className={`course-row course-row--${slug}`}
      aria-label={`${short}, ${field}. ${meta}.`}
    >
      <span className="course-row__number num" aria-hidden="true">
        {number}
      </span>
      <span className="course-row__main">
        <span className="course-row__name">{short}</span>
        <span className="course-row__field">{field}</span>
      </span>
      <span className="course-row__info">
        {ABOUT[slug] && <span className="course-row__about">{ABOUT[slug]}</span>}
        <span className="course-row__meta num">{meta}</span>
        {shown.length > 0 && (
          <span className="course-row__first">
            Semester 1: {shown.join(', ')}
            {more > 0 && <> and {more} more</>}
          </span>
        )}
      </span>
      <span className="course-row__go" aria-hidden="true">
        <Icon name="arrow" size={18} />
      </span>
    </Link>
  )
}
