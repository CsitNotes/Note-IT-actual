import { createContext } from 'react'

// status: 'unavailable' (backend not connected) | 'loading' | 'signedOut' | 'signedIn' | 'error'
export const AuthContext = createContext(null)
