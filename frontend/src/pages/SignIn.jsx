import { Link, useLocation, useNavigate } from 'react-router-dom'
import { signIn } from '../api/auth'
import { useAuth } from '../auth/useAuth'
import AuthSplit from '../components/AuthSplit'
import { Notice, PasswordField, TextField } from '../components/forms/Fields'
import { useForm } from '../components/forms/useForm'
import { validateSignIn } from '../lib/validation'

const MESSAGES = {
  notReady: 'Sign in is not connected yet. Nothing was sent.',
  rejected: 'The username, email or password is incorrect.',
}

export default function SignIn() {
  const navigate = useNavigate()
  const location = useLocation()
  const { refresh } = useAuth()
  const from = location.state?.from

  const form = useForm({
    initial: { login: '', password: '' },
    validate: validateSignIn,
    messages: MESSAGES,
    submit: async (values) => {
      await signIn(values)
      await refresh()
      // Return to the page that sent the visitor here, if there was one.
      navigate(typeof from === 'string' && from.startsWith('/') ? from : '/', { replace: true })
    },
  })
  const busy = form.status === 'submitting'

  return (
    <AuthSplit>
      <form className="form auth-map__form" onSubmit={form.onSubmit} noValidate aria-busy={busy}>
        <h1 className="auth-map__title">
          <span>Sign in</span>
        </h1>

        {form.formError && <Notice tone="error">{form.formError}</Notice>}

        <TextField
          label="Username or email"
          name="login"
          type="text"
          autoComplete="username"
          value={form.values.login}
          onChange={(e) => form.set('login', e.target.value)}
          error={form.errors.login}
          disabled={busy}
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          value={form.values.password}
          onChange={(e) => form.set('password', e.target.value)}
          error={form.errors.password}
          disabled={busy}
        />

        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy && <span className="btn__spinner" aria-hidden="true" />}
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="auth-map__switch">
          New to Note-IT? <Link to="/sign-up">Create an account</Link>
        </p>
      </form>
    </AuthSplit>
  )
}
