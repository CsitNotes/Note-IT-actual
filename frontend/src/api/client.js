import { clearToken, getToken } from '../auth/token'
import { ENDPOINTS } from './endpoints'
import { ApiError, BackendNotReadyError } from './errors'

// Set VITE_API_BASE_URL in frontend/.env.local (see .env.example). No secrets here.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export const UNAUTHORIZED_EVENT = 'noteit:unauthorized'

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
 * Logged-in calls carry `Authorization: Token <token>` as agreed in the contract.
 */
export async function request(name, { json, form, params = {}, query } = {}) {
  const endpoint = ENDPOINTS[name]
  if (!endpoint) throw new BackendNotReadyError(name)

  let url = API_BASE_URL + fillPath(endpoint.path, params)
  if (query) {
    const search = new URLSearchParams()
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== '') search.set(key, value)
    }
    const text = search.toString()
    if (text) url += (url.includes('?') ? '&' : '?') + text
  }

  const headers = { Accept: 'application/json' }
  const token = getToken()
  if (token) headers.Authorization = `Token ${token}`

  const init = { method: endpoint.method, headers }
  if (json !== undefined) {
    init.headers['Content-Type'] = 'application/json'
    init.body = JSON.stringify(json)
  } else if (form) {
    init.body = form
  }

  let response
  try {
    response = await fetch(url, init)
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
    if (response.status === 401) {
      // The token is missing, expired or revoked. Forget it and let the app
      // send the visitor to the sign-in page.
      clearToken()
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
      }
    }
    const { message, fieldErrors } = readError(data)
    throw new ApiError({ status: response.status, message, fieldErrors })
  }
  return data
}
