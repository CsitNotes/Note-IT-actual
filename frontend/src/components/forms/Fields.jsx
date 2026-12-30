import { useId, useState } from 'react'
import './forms.css'

// Builds the ids that tie a control to its label, hint and error text.
function useFieldIds(hint, error) {
  const base = useId()
  const hintId = hint ? `${base}-hint` : undefined
  const errorId = error ? `${base}-error` : undefined
  return {
    id: `${base}-control`,
    hintId,
    errorId,
    controlProps: {
      id: `${base}-control`,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
    },
  }
}

function Field({ id, label, hint, hintId, error, errorId, children }) {
  return (
    <div className="field" data-invalid={Boolean(error)}>
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

export function TextField({ label, name, error, hint, ...props }) {
  const ids = useFieldIds(hint, error)
  return (
    <Field {...ids} label={label} hint={hint} error={error}>
      <input name={name} {...ids.controlProps} {...props} />
    </Field>
  )
}

export function PasswordField({ label, name, error, hint, ...props }) {
  const ids = useFieldIds(hint, error)
  const [visible, setVisible] = useState(false)
  return (
    <Field {...ids} label={label} hint={hint} error={error}>
      <div className="password">
        <input
          name={name}
          type={visible ? 'text' : 'password'}
          {...ids.controlProps}
          {...props}
        />
        <button
          type="button"
          className="password__toggle"
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? 'Hide' : 'Show'}
          <span className="visually-hidden"> password</span>
        </button>
      </div>
    </Field>
  )
}


export function TextareaField({ label, name, error, hint, ...props }) {
  const ids = useFieldIds(hint, error)
  return (
    <Field {...ids} label={label} hint={hint} error={error}>
      <textarea name={name} {...ids.controlProps} {...props} />
    </Field>
  )
}

export function SelectField({ label, name, error, hint, options, placeholder, ...props }) {
  const ids = useFieldIds(hint, error)
  return (
    <Field {...ids} label={label} hint={hint} error={error}>
      <select name={name} {...ids.controlProps} {...props}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  )
}

export function FileField({ label, name, error, hint, ...props }) {
  const ids = useFieldIds(hint, error)
  return (
    <Field {...ids} label={label} hint={hint} error={error}>
      <input type="file" name={name} {...ids.controlProps} {...props} />
    </Field>
  )
}

// Form-level message. Errors interrupt screen readers; success is polite.
export function Notice({ tone, title, children }) {
  return (
    <div className={`notice notice--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      {title && <p className="notice__title">{title}</p>}
      <p>{children}</p>
    </div>
  )
}
