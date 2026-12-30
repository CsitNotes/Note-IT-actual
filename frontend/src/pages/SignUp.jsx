import { Link, useNavigate } from 'react-router-dom'
import { signUp } from '../api/auth'
import { useAuth } from '../auth/useAuth'
import { Notice, PasswordField, TextField } from '../components/forms/Fields'
import { useForm } from '../components/forms/useForm'
import { PASSWORD_MIN_LENGTH, validateSignUp } from '../lib/validation'
import './AuthPage.css'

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
    <section className="wrap auth">
      <div className="auth__form">
        <h1>Create your account</h1>
        <p className="auth__lede">Create an account to send feedback to the Note-IT team.</p>

        <form className="form" onSubmit={form.onSubmit} noValidate aria-busy={busy}>
          {form.formError && <Notice tone="error">{form.formError}</Notice>}

          <TextField
            label="Username"
            name="username"
            autoComplete="username"
            hint="You will use this to sign in."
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
      </div>

      <aside className="auth__aside" aria-label="About Note-IT">
        <p className="auth__aside-title">Note-IT</p>
        <p className="auth__aside-text">
          Every subject page holds notes, syllabus and past questions for BCSIT and BBA.
        </p>
        <ul className="auth__aside-links">
          <li>
            <Link to="/courses/bcsit">BCSIT subjects</Link>
          </li>
          <li>
            <Link to="/courses/bba">BBA subjects</Link>
          </li>
        </ul>
      </aside>
    </section>
  )
}
