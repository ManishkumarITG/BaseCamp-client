import { useState } from 'react'
import { Link } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { getErrorMessage } from '../../../lib/utils'
import AuthCard from '../components/AuthCard'
import { useLogin } from '../hooks/useLogin'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const login = useLogin()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    login.mutate(form)
  }

  return (
    <AuthCard
      title="Log in"
      subtitle="Welcome back."
      footer={
        <span>
          New here? <Link to="/register">Create an account</Link>
        </span>
      }
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          required
          value={form.email}
          onChange={handleChange}
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
          required
          value={form.password}
          onChange={handleChange}
        />

        {login.isError && (
          <p className="auth__error">
            {getErrorMessage(login.error)}{' '}
            {login.error?.response?.status === 403 && (
              <Link to="/verify-email" state={{ email: form.email }}>
                Verify now
              </Link>
            )}
          </p>
        )}

        <Button type="submit" disabled={login.isPending}>
          {login.isPending ? 'Logging in…' : 'Log in'}
        </Button>

        <div style={{ textAlign: 'right', marginTop: '-0.25rem' }}>
          <Link to="/forgot-password" style={{ fontSize: 'var(--text-sm)' }}>
            Forgot password?
          </Link>
        </div>
      </form>
    </AuthCard>
  )
}
