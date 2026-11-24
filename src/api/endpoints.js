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

export const ENDPOINTS = {
  signIn: null,
  signUp: null,
  currentUser: null,
  createNote: null,
}
