// Course catalogue: courses, semesters and subjects (read only).
//
// The shapes follow the API contract draft (docs/api-contract.md, PR #33):
//   GET /api/courses/                          -> [{ id, name, description }]
//   GET /api/courses/{course_id}/semesters/    -> [{ id, number }]
//   GET /api/semesters/{semester_id}/subjects/ -> [{ id, code, name, description }]
//
// Two sources, chosen by VITE_DATA_SOURCE:
//   unset or "local"  A stand-in for those three endpoints, built from src/data/courses.js
//                     (real course, semester and subject names from the draft site).
//                     Its ids are made up for local use only and are not database ids.
//   "api"             The real backend, through request().
//
// Both sources return the contract's shapes, so switching is one setting and the
// code below it does not change.
//
// The pages use URLs like /courses/bcsit/semester/3. The course slug is its name in
// lower case, and the semester is its number. This file looks up the ids the API needs.

import { COURSE_LIST } from '../data/courses'
import { request } from './client'
import { ApiError, NotFoundError } from './errors'

export const isLocalData = import.meta.env.VITE_DATA_SOURCE !== 'api'

// ---- local stand-in for the three endpoints --------------------------------

function buildLocalTables() {
  const courses = []
  const semesters = []
  const subjects = new Map()
  let semesterId = 0
  let subjectId = 0
  COURSE_LIST.forEach((course, ci) => {
    courses.push({ id: ci + 1, name: course.short, description: course.fullName })
    course.semesters.forEach((list, si) => {
      semesterId += 1
      semesters.push({ id: semesterId, course: ci + 1, number: si + 1 })
      subjects.set(
        semesterId,
        list.map(([code, name, description]) => ({ id: ++subjectId, code, name, description })),
      )
    })
  })
  return { courses, semesters, subjects }
}

const local = (() => {
  const tables = buildLocalTables()
  return {
    async courses() {
      return tables.courses
    },
    async courseSemesters({ course_id: id }) {
      if (!tables.courses.some((c) => c.id === id)) throw new NotFoundError(`course ${id}`)
      return tables.semesters.filter((s) => s.course === id).map(({ id: sid, number }) => ({ id: sid, number }))
    },
    async semesterSubjects({ semester_id: id }) {
      const list = tables.subjects.get(id)
      if (!list) throw new NotFoundError(`semester ${id}`)
      return list
    },
  }
})()

// ---- one call path for both sources ------------------------------------------

async function call(name, params) {
  if (isLocalData) return local[name](params)
  try {
    return await request(name, { params })
  } catch (error) {
    // The contract says 404 means the course or semester does not exist.
    if (error instanceof ApiError && error.status === 404) throw new NotFoundError(name)
    throw error
  }
}

const slugOf = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

let coursesPromise
// Courses with their semesters. Kept for the visit so each page does not repeat the calls.
function loadCourses() {
  coursesPromise ??= (async () => {
    const courses = await call('courses')
    return Promise.all(
      courses.map(async (c) => {
        const semesters = await call('courseSemesters', { course_id: c.id })
        const slug = slugOf(c.name)
        return {
          id: c.id,
          slug,
          short: c.name,
          fullName: c.description,
          path: `/courses/${slug}`,
          semesters: [...semesters].sort((a, b) => a.number - b.number),
        }
      }),
    )
  })().catch((error) => {
    coursesPromise = undefined
    throw error
  })
  return coursesPromise
}

const summary = ({ semesters, ...course }) => ({ ...course, semesterCount: semesters.length })

async function findCourse(slug) {
  const course = (await loadCourses()).find((c) => c.slug === slug)
  if (!course) throw new NotFoundError(`course ${slug}`)
  return course
}

// ---- what the pages call ---------------------------------------------------

// -> [{ id, slug, short, fullName, path, semesterCount }]
export async function getCourses() {
  return (await loadCourses()).map(summary)
}

// -> { id, slug, short, fullName, path, semesterCount, semesters: [{ id, number }] }
export async function getCourse(slug) {
  const course = await findCourse(slug)
  return { ...summary(course), semesters: course.semesters }
}

// -> { course: { slug, short, fullName, path }, number, semesterCount,
//      subjects: [{ id, code, name, description? }] }
export async function getSemester(slug, number) {
  const course = await findCourse(slug)
  const semester = course.semesters.find((s) => String(s.number) === String(number))
  if (!semester) throw new NotFoundError(`semester ${number}`)
  const subjects = await call('semesterSubjects', { semester_id: semester.id })
  return {
    course: { slug: course.slug, short: course.short, fullName: course.fullName, path: course.path },
    number: semester.number,
    semesterCount: course.semesters.length,
    subjects,
  }
}

// -> { course, number, semesterCount, subject: { id, code, name, description? } }
export async function getSubject(slug, number, subjectId) {
  const semester = await getSemester(slug, number)
  const subject = semester.subjects.find((s) => String(s.id) === String(subjectId))
  if (!subject) throw new NotFoundError(`subject ${subjectId}`)
  return { ...semester, subject }
}
