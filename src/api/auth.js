import { request } from './client'
import { ENDPOINTS } from './endpoints'

// PROVISIONAL FIELD NAMES. Confirm with the backend team before enabling.
// They are only used once the matching ENDPOINTS entry is filled in.

export function signIn({ email, password }) {
  return request('signIn', { json: { email, password } })
}

export function signUp({ name, email, password }) {
  return request('signUp', { json: { name, email, password } })
}

export const isCurrentUserAvailable = () => Boolean(ENDPOINTS.currentUser)

// Returns the signed-in user, or null when signed out (HTTP 401/403).
// CONTRACT NEEDED: the response shape and which field marks an admin.
export async function getCurrentUser() {
  try {
    const data = await request('currentUser')
    return {
      name: data?.name ?? '',
      // Safe default: nobody is treated as admin until the backend defines how
      // admins are identified. Replace with the real field.
      isAdmin: false,
    }
  } catch (err) {
    if (err.status === 401 || err.status === 403) return null
    throw err
  }
}
