import { Link, useLocation, useNavigate } from 'react-router-dom'
import { signIn } from '../api/auth'
import { useAuth } from '../auth/useAuth'
import { Notice, PasswordField, TextField } from '../components/forms/Fields'
import { useForm } from '../components/forms/useForm'
import { validateSignIn } from '../lib/validation'
import './AuthPage.css'

const MESSAGES = {
  notReady:
    'Sign in is not available yet. The accounts service is not connected to this site, so nothing was sent.',
  rejected: 'The username, email or password is incorrect. Check them and try again.',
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
    <section className="wrap auth">
      <h1>Sign in</h1>
      <p className="auth__lede">Sign in with your username or email.</p>

      <form className="form" onSubmit={form.onSubmit} noValidate aria-busy={busy}>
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
      </form>

      <p className="auth__switch">
        New to Note-IT? <Link to="/sign-up">Create an account</Link>
      </p>
    </section>
  )
}
