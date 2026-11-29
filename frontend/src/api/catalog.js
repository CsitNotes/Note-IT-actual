// Course catalogue: courses, semesters and subjects (read only).
//
// Two sources, chosen by VITE_DATA_SOURCE:
//   unset or "local"   Course, semester and subject names come from src/data/courses.js
//                      (ported from the draft site). That is real catalogue data. There are
//                      no note counts here, because no real ones exist yet.
//   "api"              Calls the backend through request(). Needs the endpoints in
//                      api/endpoints.js to be filled in by the backend team.
//
// The pages only call getCourses, getCourse and getSemester, so switching sources
// changes nothing else.
//
// Shapes the pages expect (the API source must return the same):
//   getCourses()          -> [{ slug, number, short, field, fullName, path,
//                               semesterCount, subjectCount, firstSemesterNames? }]
//   getCourse(slug)       -> { ...course above, semesters: [{ number, subjectCount, subjectNames?, noteCount? }] }
//   getSemester(slug, n)  -> { course: { slug, short, fullName, path }, number, semesterCount,
//                              subjects: [{ code, name, noteCount? }] }
//
// ASSUMPTION TO CONFIRM WITH THE BACKEND: the field names above, and that note counts
// are provided per subject (pages show counts only when present). If the backend uses other names, map them in apiSource only.

import { COURSES, COURSE_LIST } from '../data/courses'
import { request } from './client'
import { NotFoundError } from './errors'

export const isLocalData = import.meta.env.VITE_DATA_SOURCE !== 'api'

// ---- local source -------------------------------------------------------

function summary(course) {
  return {
    slug: course.slug,
    number: course.number,
    short: course.short,
    field: course.field,
    fullName: course.fullName,
    path: course.path,
    semesterCount: course.semesters.length,
    subjectCount: course.semesters.reduce((n, s) => n + s.length, 0),
    firstSemesterNames: course.semesters[0].map(([, name]) => name),
  }
}

const findCourse = (slug) => {
  if (!Object.hasOwn(COURSES, slug)) throw new NotFoundError(`course ${slug}`)
  return COURSES[slug]
}

const localSource = {
  async getCourses() {
    return COURSE_LIST.map(summary)
  },

  async getCourse(slug) {
    const course = findCourse(slug)
    return {
      ...summary(course),
      semesters: course.semesters.map((subjects, i) => ({
        number: i + 1,
        subjectCount: subjects.length,
        subjectNames: subjects.map(([, name]) => name),
      })),
    }
  },

  async getSemester(slug, number) {
    const course = findCourse(slug)
    const n = Number(number)
    if (!Number.isInteger(n) || n < 1 || n > course.semesters.length) {
      throw new NotFoundError(`semester ${number}`)
    }
    return {
      course: { slug: course.slug, short: course.short, fullName: course.fullName, path: course.path },
      number: n,
      semesterCount: course.semesters.length,
      subjects: course.semesters[n - 1].map(([code, name]) => ({
        code,
        name,
      })),
    }
  },
}

// ---- api source ----------------------------------------------------------

// Throws BackendNotReadyError until the endpoints exist. Returns the response as is:
// it must already match the shapes at the top of this file.
const apiSource = {
  getCourses: () => request('courses'),
  getCourse: (slug) => request('course', { params: { slug } }),
  getSemester: (slug, number) => request('semester', { params: { slug, semester: number } }),
}

const source = isLocalData ? localSource : apiSource

export const getCourses = () => source.getCourses()
export const getCourse = (slug) => source.getCourse(slug)
export const getSemester = (slug, number) => source.getSemester(slug, number)
