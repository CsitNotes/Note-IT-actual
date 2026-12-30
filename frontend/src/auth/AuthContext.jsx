import { useCallback, useEffect, useMemo, useState } from 'react'
import { getCurrentUser, isCurrentUserAvailable, signOut as signOutRequest } from '../api/auth'
import { getToken } from './token'
import { AuthContext } from './authContext'

const SIGNED_OUT = { status: 'signedOut', user: null }
const ERROR_STATE = { status: 'error', user: null }
const toState = (user) => ({ status: user ? 'signedIn' : 'signedOut', user })

export function AuthProvider({ children }) {
  const [state, setState] = useState(() => ({
    status: isCurrentUserAvailable() ? (getToken() ? 'loading' : 'signedOut') : 'unavailable',
    user: null,
  }))

  // On page load, exchange a saved token for the signed-in user.
  useEffect(() => {
    if (!isCurrentUserAvailable() || !getToken()) return undefined
    let cancelled = false
    getCurrentUser()
      .then((user) => !cancelled && setState(toState(user)))
      .catch(() => !cancelled && setState(ERROR_STATE))
    return () => {
      cancelled = true
    }
  }, [])

  // Re-check after sign in, or when the user presses "Try again".
  const refresh = useCallback(async () => {
    if (!isCurrentUserAvailable()) return
    if (!getToken()) {
      setState(SIGNED_OUT)
      return
    }
    setState({ status: 'loading', user: null })
    try {
      setState(toState(await getCurrentUser()))
    } catch {
      setState(ERROR_STATE)
    }
  }, [])

  // Tell the server to drop the token, then forget it in this browser.
  const logout = useCallback(async () => {
    try {
      await signOutRequest()
    } catch {
      // The token is already cleared locally, so the user is still signed out.
    }
    setState(SIGNED_OUT)
  }, [])

  const value = useMemo(() => ({ ...state, refresh, logout }), [state, refresh, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
