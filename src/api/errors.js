// The endpoint for this action has not been provided by the backend yet.
export class BackendNotReadyError extends Error {
  constructor(action) {
    super(`Backend endpoint not configured: ${action}`)
    this.name = 'BackendNotReadyError'
    this.action = action
  }
}

// The backend answered with an error, or could not be reached (status 0).
export class ApiError extends Error {
  constructor({ status, message, fieldErrors = {} }) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}
