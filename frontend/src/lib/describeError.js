import { ApiError, BackendNotReadyError } from '../api/errors'

// Turns a thrown error into text for users. Never exposes internals.
// `labels` lets each form say what it was trying to do.
export function describeError(err, { notReady, rejected } = {}) {
  if (err instanceof BackendNotReadyError) return notReady ?? 'This feature is not available yet.'
  if (err instanceof ApiError) {
    if (err.status === 0) {
      return err.message || 'Could not reach the server. Check your connection and try again.'
    }
    if (rejected && (err.status === 401 || err.status === 403)) return rejected
    if (err.status === 401) return 'Your session has ended. Sign in again to continue.'
    if (err.status === 403) return 'You do not have permission to do that.'
    if (err.message) return err.message
    if (err.status === 404) return 'We could not find what you asked for.'
    if (err.status >= 500) return 'The server had a problem. Try again in a moment.'
  }
  return 'Something went wrong. Try again.'
}
