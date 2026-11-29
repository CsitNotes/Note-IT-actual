// BACKEND CONTRACT NEEDED.
//
// The backend (backend/ in this repo) has no API endpoints yet: no apps, models,
// serializers, auth settings or routes beyond /admin/. Entries that are not null
// below come from the API contract draft. Nothing is invented.
// Each entry stays `null` until the backend team provides the real path and
// method. While an entry is null, the matching call throws BackendNotReadyError
// and the UI says the feature is not connected. Nothing is sent and nothing is
// reported as saved.
//
// When the backend is ready, replace a null with { path: '/api/...', method: 'POST' }.
// A path may hold {name} placeholders, for example '/api/courses/{slug}/'.
// They are filled from the `params` passed to request().

export const ENDPOINTS = {
  signIn: null,
  signUp: null,
  currentUser: null,
  createNote: null,
  // Course catalogue (read only). Paths come from docs/api-contract.md, the API
  // contract draft in PR #33 (branch 32-shared/api-contract). Confirm them when it merges.
  courses: { path: '/api/courses/', method: 'GET' },
  courseSemesters: { path: '/api/courses/{course_id}/semesters/', method: 'GET' },
  semesterSubjects: { path: '/api/semesters/{semester_id}/subjects/', method: 'GET' },
}
