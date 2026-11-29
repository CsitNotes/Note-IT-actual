// BACKEND CONTRACT NEEDED.
//
// The backend (backend/ in this repo) has no API endpoints yet: no apps, models,
// serializers, auth settings or routes beyond /admin/. Nothing below is invented.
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
  // Course catalogue (read only). Shapes the pages expect are in api/catalog.js.
  courses: null,
  course: null, // placeholder: {slug}
  semester: null, // placeholders: {slug}, {semester}
}
