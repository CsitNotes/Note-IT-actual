import { Link } from 'react-router-dom'
import { NotFoundError } from '../api/errors'
import { describeError } from '../lib/describeError'
import NotFound from '../pages/NotFound'
import StatusMessage from './StatusMessage'

// Shows the loading, error or not-found state for a useAsync result.
// Returns null when the data is ready, so the page can render it.
export default function CatalogState({ state, loading, title = 'Could not load the courses' }) {
  if (state.status === 'loading') return loading
  if (state.status !== 'error') return null

  if (state.error instanceof NotFoundError) return <NotFound />

  const message = describeError(state.error, {
    notReady: 'Course data is not connected to the backend yet.',
  })
  return (
    <StatusMessage
      title={title}
      actions={
        <>
          <button type="button" className="btn btn--primary" onClick={state.retry}>
            Try again
          </button>
          <Link className="btn" to="/">
            Go to home
          </Link>
        </>
      }
    >
      {message}
    </StatusMessage>
  )
}
