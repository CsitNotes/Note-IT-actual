import { useState } from 'react'
import { ApiError } from '../../api/errors'
import { describeError } from '../../lib/describeError'

/**
 * Shared form behaviour: validate, focus the first problem, submit once,
 * and report loading, field errors, a form-level error, and success.
 * Success is set only after `submit` resolves, never before.
 */
export function useForm({ initial, validate, submit, messages }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | success

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e))
  }

  async function onSubmit(event) {
    event.preventDefault()
    if (status === 'submitting') return
    const form = event.currentTarget

    const found = validate(values)
    setErrors(found)
    setFormError('')
    const first = Object.keys(found)[0]
    if (first) {
      form.elements.namedItem(first)?.focus()
      return
    }

    setStatus('submitting')
    try {
      await submit(values)
      setStatus('success')
    } catch (err) {
      const extra = []
      const fieldErrors = {}
      if (err instanceof ApiError) {
        for (const [key, text] of Object.entries(err.fieldErrors)) {
          if (key in values) fieldErrors[key] = text
          else extra.push(text)
        }
      }
      setErrors(fieldErrors)
      setFormError(extra.length ? extra.join(' ') : describeError(err, messages))
      setStatus('idle')
    }
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setFormError('')
    setStatus('idle')
  }

  return { values, errors, formError, status, set, setValues, reset, onSubmit }
}
