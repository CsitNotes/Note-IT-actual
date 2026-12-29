// The API uses a token in the Authorization header (see docs/api-contract.md).
// Keep it in one place so login, page loads and logout all agree.
const TOKEN_KEY = 'noteit.authToken'

function storage() {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function getToken() {
  return storage()?.getItem(TOKEN_KEY) ?? null
}

export function saveToken(token) {
  if (!token) return
  storage()?.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  storage()?.removeItem(TOKEN_KEY)
}
