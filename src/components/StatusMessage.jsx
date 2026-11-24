import './StatusMessage.css'

// Shared layout for error and not-found states.
export default function StatusMessage({ title, children, actions }) {
  return (
    <section className="wrap status" role="alert">
      <h1>{title}</h1>
      <p>{children}</p>
      <div className="status__actions">{actions}</div>
    </section>
  )
}
