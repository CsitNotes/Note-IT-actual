import { ENDPOINTS } from './endpoints'
import { ApiError, BackendNotReadyError } from './errors'

// Set VITE_API_BASE_URL in frontend/.env.local (see .env.example). No secrets here.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

// ASSUMPTION TO CONFIRM: error bodies follow Django REST Framework defaults,
// either { detail: "..." } or { field: ["message"] }. Backend installs DRF.
function readError(data) {
  if (!data || typeof data !== 'object') return { message: '', fieldErrors: {} }
  if (typeof data.detail === 'string') {
    return { message: data.detail, fieldErrors: {} }
  }
  const fieldErrors = {}
  for (const [key, value] of Object.entries(data)) {
    const text = Array.isArray(value) ? value.join(' ') : String(value)
    fieldErrors[key] = text
  }
  return { message: '', fieldErrors }
}

function fillPath(path, params) {
  return path.replace(/\{(\w+)\}/g, (_, key) => encodeURIComponent(params[key] ?? ''))
}

/**
 * The only place the frontend calls the backend.
 * `name` is a key of ENDPOINTS. Pass `json` or `form` (FormData) as the body.
 *
 * NOT DECIDED BY THE BACKEND YET, so not implemented here: how sessions or
 * tokens are carried (cookies, CSRF header, bearer token). Do not store tokens
 * in localStorage. Add the agreed mechanism in this file only.
 */
export async function request(name, { json, form, params = {} } = {}) {
  const endpoint = ENDPOINTS[name]
  if (!endpoint) throw new BackendNotReadyError(name)

  const init = { method: endpoint.method, headers: { Accept: 'application/json' } }
  if (json !== undefined) {
    init.headers['Content-Type'] = 'application/json'
    init.body = JSON.stringify(json)
  } else if (form) {
    init.body = form
  }

  let response
  try {
    response = await fetch(API_BASE_URL + fillPath(endpoint.path, params), init)
  } catch {
    throw new ApiError({
      status: 0,
      message: 'Could not reach the server. Check your connection and try again.',
    })
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    // Empty or non-JSON body is fine for some responses.
  }

  if (!response.ok) {
    const { message, fieldErrors } = readError(data)
    throw new ApiError({ status: response.status, message, fieldErrors })
  }
  return data
}
