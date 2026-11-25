import { Link } from 'react-router-dom'
import StatusMessage from '../components/StatusMessage'

export default function NotFound() {
  return (
    <StatusMessage
      title="Page not found"
      actions={
        <>
          <Link className="btn btn--primary" to="/">
            Go to home
          </Link>
          <Link className="btn" to="/#courses">
            Choose your course
          </Link>
        </>
      }
    >
      The address may be mistyped, or the page has moved.
    </StatusMessage>
  )
}
