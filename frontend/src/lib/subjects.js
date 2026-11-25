import { COURSE_LIST } from '../data/courses'

// Flat list of every subject with the course and semester it belongs to.
export const ALL_SUBJECTS = COURSE_LIST.flatMap((course) =>
  course.semesters.flatMap((subjects, i) =>
    subjects.map(([code, name]) => ({
      key: `${course.slug}-${i + 1}-${code}`,
      code,
      name,
      course,
      semester: i + 1,
    })),
  ),
)

export const countSubjects = (course) =>
  course.semesters.reduce((total, subjects) => total + subjects.length, 0)

// Case-insensitive match on subject code, name or course name.
export function searchSubjects(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return ALL_SUBJECTS.filter(
    (s) =>
      s.code.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.course.short.toLowerCase().includes(q),
  )
}
