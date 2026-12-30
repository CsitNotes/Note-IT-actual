// Paths and methods come from docs/api-contract.md.
// A path may hold {name} placeholders, for example '/api/courses/{course_id}/semesters/'.
// They are filled from the `params` passed to request().
// While an entry is null, the matching call throws BackendNotReadyError.

export const ENDPOINTS = {
  signIn: { path: '/api/auth/login/', method: 'POST' },
  signUp: { path: '/api/auth/signup/', method: 'POST' },
  signOut: { path: '/api/auth/logout/', method: 'POST' },
  currentUser: { path: '/api/auth/me/', method: 'GET' },
  createNote: null,
  courses: { path: '/api/courses/', method: 'GET' },
  courseSemesters: { path: '/api/courses/{course_id}/semesters/', method: 'GET' },
  semesterSubjects: { path: '/api/semesters/{semester_id}/subjects/', method: 'GET' },
  subjectResources: { path: '/api/subjects/{subject_id}/resources/', method: 'GET' },
  feedback: { path: '/api/feedback/', method: 'POST' },
}
