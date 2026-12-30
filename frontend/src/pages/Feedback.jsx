import { useAuth } from '../auth/useAuth'
import { sendFeedback } from '../api/feedback'
import { Notice, SelectField, TextareaField } from '../components/forms/Fields'
import { useForm } from '../components/forms/useForm'
import { validateFeedback } from '../lib/validation'
import './AuthPage.css'

const RATING_OPTIONS = [
  { value: '5', label: '5 – Excellent' },
  { value: '4', label: '4 – Good' },
  { value: '3', label: '3 – Okay' },
  { value: '2', label: '2 – Poor' },
  { value: '1', label: '1 – Bad' },
]

const MESSAGES = {
  notReady: 'Feedback is not available yet. The feedback service is not connected to this site.',
  rejected: 'Please sign in again to send feedback.',
}

export default function Feedback() {
  const { user } = useAuth()

  const form = useForm({
    initial: { message: '', rating: '' },
    validate: validateFeedback,
    messages: MESSAGES,
    submit: (values) => sendFeedback(values),
  })
  const busy = form.status === 'submitting'

  if (form.status === 'success') {
    return (
      <section className="wrap auth auth--wide">
        <h1>Thank you for your feedback</h1>
        <div className="auth__done">
          <Notice tone="success" title="Feedback sent">
            Your message was sent to the Note-IT team.
          </Notice>
          <button type="button" className="btn btn--primary" onClick={form.reset}>
            Send another
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="wrap auth auth--wide">
      <h1>Send feedback</h1>
      <p className="auth__lede">
        Signed in as {user?.username}. Tell us what works, what is missing, or what to fix.
      </p>

      <form className="form" onSubmit={form.onSubmit} noValidate aria-busy={busy}>
        {form.formError && <Notice tone="error">{form.formError}</Notice>}

        <TextareaField
          label="Message"
          name="message"
          rows={5}
          value={form.values.message}
          onChange={(e) => form.set('message', e.target.value)}
          error={form.errors.message}
          disabled={busy}
        />
        <SelectField
          label="Rating (optional)"
          name="rating"
          placeholder="No rating"
          hint="1 is bad, 5 is excellent."
          options={RATING_OPTIONS}
          value={form.values.rating}
          onChange={(e) => form.set('rating', e.target.value)}
          error={form.errors.rating}
          disabled={busy}
        />

        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy && <span className="btn__spinner" aria-hidden="true" />}
          {busy ? 'Sending…' : 'Send feedback'}
        </button>
      </form>
    </section>
  )
}
