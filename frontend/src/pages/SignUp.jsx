import { Link, useNavigate } from 'react-router-dom'
import { signUp } from '../api/auth'
import { useAuth } from '../auth/useAuth'
import AuthSplit from '../components/AuthSplit'
import { Notice, PasswordField, TextField } from '../components/forms/Fields'
import { useForm } from '../components/forms/useForm'
import { validateSignUp } from '../lib/validation'

const MESSAGES = {
  notReady: 'Sign up is not connected yet. No account was created.',
}

export default function SignUp() {
  const navigate = useNavigate()
  const { refresh } = useAuth()

  const form = useForm({
    initial: { username: '', email: '', password: '', confirmPassword: '' },
    validate: validateSignUp,
    messages: MESSAGES,
    // The confirmation field is checked here and is not sent to the backend.
    submit: async ({ username, email, password }) => {
      await signUp({ username, email, password })
      await refresh()
      navigate('/')
    },
  })
  const busy = form.status === 'submitting'

  return (
    <AuthSplit aside="end">
      <form className="form auth-map__form" onSubmit={form.onSubmit} noValidate aria-busy={busy}>
        <h1 className="auth-map__title">
          <span>Create your account</span>
        </h1>

        {form.formError && <Notice tone="error">{form.formError}</Notice>}

        <TextField
          label="Username"
          name="username"
          autoComplete="username"
          value={form.values.username}
          onChange={(e) => form.set('username', e.target.value)}
          error={form.errors.username}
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

        <p className="auth-map__switch">
          Already have an account? <Link to="/sign-in">Sign in</Link>
        </p>
      </form>
    </AuthSplit>
  )
}
