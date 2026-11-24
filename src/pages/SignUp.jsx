import { Link } from 'react-router-dom'
import { signUp } from '../api/auth'
import { Notice, PasswordField, TextField } from '../components/forms/Fields'
import { useForm } from '../components/forms/useForm'
import { PASSWORD_MIN_LENGTH, validateSignUp } from '../lib/validation'
import './AuthPage.css'

const MESSAGES = {
  notReady:
    'Sign up is not available yet. The accounts service is not connected to this site, so no account was created.',
}

export default function SignUp() {
  const form = useForm({
    initial: { name: '', email: '', password: '', confirmPassword: '' },
    validate: validateSignUp,
    messages: MESSAGES,
    // The confirmation field is checked here and is not sent to the backend.
    submit: ({ name, email, password }) => signUp({ name, email, password }),
  })
  const busy = form.status === 'submitting'

  if (form.status === 'success') {
    return (
      <section className="wrap auth">
        <h1>Account created</h1>
        <div className="auth__done">
          <Notice tone="success">Your account is ready. Sign in to continue.</Notice>
          <Link className="btn btn--primary" to="/sign-in">
            Go to sign in
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="wrap auth">
      <h1>Create your account</h1>
      <p className="auth__lede">Sign up to use Note-IT.</p>

      <form className="form" onSubmit={form.onSubmit} noValidate aria-busy={busy}>
        {form.formError && <Notice tone="error">{form.formError}</Notice>}

        <TextField
          label="Full name"
          name="name"
          autoComplete="name"
          value={form.values.name}
          onChange={(e) => form.set('name', e.target.value)}
          error={form.errors.name}
          disabled={busy}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.values.email}
          onChange={(e) => form.set('email', e.target.value)}
          error={form.errors.email}
          disabled={busy}
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="new-password"
          hint={`Use at least ${PASSWORD_MIN_LENGTH} characters.`}
          value={form.values.password}
          onChange={(e) => form.set('password', e.target.value)}
          error={form.errors.password}
          disabled={busy}
        />
        <PasswordField
          label="Confirm password"
          name="confirmPassword"
          autoComplete="new-password"
          value={form.values.confirmPassword}
          onChange={(e) => form.set('confirmPassword', e.target.value)}
          error={form.errors.confirmPassword}
          disabled={busy}
        />

        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy && <span className="btn__spinner" aria-hidden="true" />}
          {busy ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="auth__switch">
        Already have an account? <Link to="/sign-in">Sign in</Link>
      </p>
    </section>
  )
}
