import { Component } from 'react'
import StatusMessage from './StatusMessage'

// Catches render errors so users see a recovery option, never a stack trace.
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <StatusMessage
        title="This page didn't load"
        actions={
          <>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
            <a className="btn" href="/">
              Go to home
            </a>
          </>
        }
      >
        Something went wrong on our side. Reload the page, or go back to the
        home page and try again.
      </StatusMessage>
    )
  }
}
