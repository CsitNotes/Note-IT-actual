import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getCurrentUser, isCurrentUserAvailable, signOut as signOutRequest } from '../api/auth'
import { UNAUTHORIZED_EVENT } from '../api/client'
import { getToken } from './token'
import { AuthContext } from './authContext'

const SIGNED_OUT = { status: 'signedOut', user: null }
const ERROR_STATE = { status: 'error', user: null }
const toState = (user) => ({ status: user ? 'signedIn' : 'signedOut', user })

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [state, setState] = useState(() => ({
    status: isCurrentUserAvailable() ? (getToken() ? 'loading' : 'signedOut') : 'unavailable',
    user: null,
  }))

  // A 401 from any API call ends the session and sends the visitor to sign in.
  useEffect(() => {
    const onUnauthorized = () => {
      setState(SIGNED_OUT)
      if (location.pathname !== '/sign-in') {
        navigate('/sign-in', {
          replace: true,
          state: { from: `${location.pathname}${location.search}${location.hash}` },
        })
      }
    }
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
  }, [navigate, location.pathname, location.search, location.hash])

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
