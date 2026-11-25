import { useCallback, useEffect, useMemo, useState } from 'react'
import { getCurrentUser, isCurrentUserAvailable } from '../api/auth'
import { AuthContext } from './authContext'

const toState = (user) => ({ status: user ? 'signedIn' : 'signedOut', user })
const ERROR_STATE = { status: 'error', user: null }

export function AuthProvider({ children }) {
  const [state, setState] = useState(() => ({
    status: isCurrentUserAvailable() ? 'loading' : 'unavailable',
    user: null,
  }))

  // Initial check. Skipped while the backend endpoint is not configured.
  useEffect(() => {
    if (!isCurrentUserAvailable()) return undefined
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
    setState({ status: 'loading', user: null })
    try {
      setState(toState(await getCurrentUser()))
    } catch {
      setState(ERROR_STATE)
    }
  }, [])

  const value = useMemo(() => ({ ...state, refresh }), [state, refresh])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
