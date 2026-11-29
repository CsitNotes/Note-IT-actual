import { useEffect, useState } from 'react'

// Runs load(...args) and reports { status: 'loading' | 'ready' | 'error', data, error }.
// `load` must be a stable function (module level). `args` are strings or numbers.
// retry() runs it again. A change of args starts a new load and shows loading at once.
export function useAsync(load, ...args) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ id: null })
  const key = JSON.stringify(args)
  const id = `${key}#${attempt}`

  useEffect(() => {
    let live = true
    load(...JSON.parse(key)).then(
      (data) => live && setResult({ id, status: 'ready', data }),
      (error) => live && setResult({ id, status: 'error', error }),
    )
    return () => {
      live = false
    }
  }, [load, key, id])

  const current = result.id === id ? result : { status: 'loading' }
  return { ...current, retry: () => setAttempt((n) => n + 1) }
}
