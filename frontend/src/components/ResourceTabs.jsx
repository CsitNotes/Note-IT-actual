import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { RESOURCE_TYPES, getResources } from '../api/resources'
import { NotFoundError } from '../api/errors'
import { describeError } from '../lib/describeError'
import { useAsync } from '../lib/useAsync'
import Icon from './Icon'
import './ResourceTabs.css'

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

function ResourceLoading({ label }) {
  return (
    <ul className="resource-list" role="status" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <li key={i} className="resource-item resource-item--loading">
          <span className="skeleton" style={{ width: '55%', height: '1.5rem' }} />
          <span className="skeleton" style={{ width: '7rem', height: '1rem' }} />
        </li>
      ))}
    </ul>
  )
}

export default function ResourceTabs({ subjectId, subjectName, backTo }) {
  const [active, setActive] = useState(RESOURCE_TYPES[0].value)
  const baseId = useId()
  const state = useAsync(getResources, subjectId, active)
  const activeLabel = RESOURCE_TYPES.find((t) => t.value === active)?.label ?? 'resources'
  const panelId = `${baseId}-panel`
  const resources = state.status === 'ready' ? state.data : []

  return (
    <section className="resources" aria-labelledby={`${baseId}-title`}>
      <h2 id={`${baseId}-title`} className="resources__title">
        Study resources
      </h2>

      <div className="resource-tabs" role="tablist" aria-label="Resource type">
        {RESOURCE_TYPES.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            id={`${baseId}-${tab.value}`}
            aria-selected={active === tab.value}
            aria-controls={panelId}
            className="resource-tab"
            onClick={() => setActive(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-${active}`}
        className="resource-panel"
      >
        {state.status === 'loading' && <ResourceLoading label={`Loading ${activeLabel.toLowerCase()}`} />}

        {state.status === 'error' && state.error instanceof NotFoundError && (
          <div className="resource-empty">
            <p>We could not find this subject. It may have been moved or removed.</p>
            {backTo && (
              <Link className="btn" to={backTo}>
                Back to the subject list
              </Link>
            )}
          </div>
        )}

        {state.status === 'error' && !(state.error instanceof NotFoundError) && (
          <div className="resource-error" role="alert">
            <p className="resource-error__title">Could not load {activeLabel.toLowerCase()}</p>
            <p>
              {describeError(state.error, {
                notReady: 'Resources are not connected to the backend yet.',
              })}
            </p>
            <button type="button" className="btn" onClick={state.retry}>
              Try again
            </button>
          </div>
        )}

        {state.status === 'ready' && resources.length === 0 && (
          <div className="resource-empty">
            <p>
              No {activeLabel.toLowerCase()} are available for {subjectName || 'this subject'} yet.
            </p>
            {backTo && (
              <Link className="btn" to={backTo}>
                Browse other subjects
              </Link>
            )}
          </div>
        )}

        {state.status === 'ready' && resources.length > 0 && (
          <ul className="resource-list">
            {resources.map((resource, i) => (
              <li key={resource.id} className="resource-item" style={{ '--i': i }}>
                <div className="resource-item__text">
                  <a
                    className="resource-item__link"
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {resource.title}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                  {resource.created_at && (
                    <span className="resource-item__date num">Added {formatDate(resource.created_at)}</span>
                  )}
                </div>
                <span className="resource-item__go" aria-hidden="true">
                  <Icon name="arrow" size={18} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
