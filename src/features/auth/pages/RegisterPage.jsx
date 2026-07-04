import { useState } from 'react'
import { Link } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { getErrorMessage } from '../../../lib/utils'
import AuthCard from '../components/AuthCard'
import { useRegister } from '../hooks/useRegister'

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const register = useRegister()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    register.mutate(form)
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start organizing your work."
      footer={
        <span>
          Already have an account? <Link to="/login">Log in</Link>
        </span>
      }
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <Input
          id="name"
          name="name"
          type="text"
          label="Name"
          autoComplete="name"
          required
          value={form.name}
          onChange={handleChange}
        />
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
          autoComplete="new-password"
          minLength={8}
          required
          value={form.password}
          onChange={handleChange}
        />

        {register.isError && <p className="auth__error">{getErrorMessage(register.error)}</p>}

        <Button type="submit" disabled={register.isPending}>
          {register.isPending ? 'Creating account…' : 'Sign up'}
        </Button>
      </form>
    </AuthCard>
  )
}
