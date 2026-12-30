import { clearToken, getToken, saveToken } from '../auth/token'
import { request } from './client'
import { ENDPOINTS } from './endpoints'

// Fields and responses follow docs/api-contract.md.
// Sign in and sign up return { token, user }. The token is saved so later
// calls can send it in the Authorization header.

export async function signIn({ login, password }) {
  const data = await request('signIn', { json: { login: login.trim(), password } })
  saveToken(data?.token)
  return data
}

export async function signUp({ username, email, password }) {
  const data = await request('signUp', {
    json: { username: username.trim(), email: email.trim(), password },
  })
  saveToken(data?.token)
  return data
}

export const isCurrentUserAvailable = () => Boolean(ENDPOINTS.currentUser)

function toUser(data) {
  if (!data) return null
  return { id: data.id, username: data.username, email: data.email }
}

// Returns the signed-in user, or null when signed out (HTTP 401/403).
export async function getCurrentUser() {
  if (!getToken()) return null
  try {
    return toUser(await request('currentUser'))
  } catch (err) {
    if (err.status === 401 || err.status === 403) {
      clearToken()
      return null
    }
    throw err
  }
}

// After a successful login, the browser keeps the token until logout or a 401.
export async function signOut() {
  try {
    if (getToken()) await request('signOut')
  } finally {
    clearToken()
  }
}
