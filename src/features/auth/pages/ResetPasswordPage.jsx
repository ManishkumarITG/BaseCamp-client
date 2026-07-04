import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import { resetPassword } from '../api/authApi'
import AuthCard from '../components/AuthCard'

export default function ResetPasswordPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const toast = useToast()
  const [form, setForm] = useState({
    email: location.state?.email || '',
    otp: '',
    new_password: '',
  })
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const reset = useMutation({
    mutationFn: () =>
      resetPassword({
        email: form.email.trim(),
        otp: form.otp.trim(),
        new_password: form.new_password,
      }),
    onSuccess: () => {
      toast.success('Password reset. Please log in.')
      navigate('/login', { replace: true })
    },
  })

  const submit = (e) => {
    e.preventDefault()
    reset.mutate()
  }

  return (
    <AuthCard
      title="Set a new password"
      subtitle="Enter the code we emailed you and choose a new password."
    >
      <form className="auth__form" onSubmit={submit}>
        {!location.state?.email && (
          <Input id="email" name="email" type="email" label="Email" required value={form.email} onChange={change} />
        )}
        <Input
          id="otp"
          name="otp"
          label="Reset code"
          inputMode="numeric"
          autoComplete="one-time-code"
          required
          value={form.otp}
          onChange={change}
        />
        <Input
          id="new_password"
          name="new_password"
          type="password"
          label="New password"
          autoComplete="new-password"
          minLength={8}
          required
          value={form.new_password}
          onChange={change}
        />
        {reset.isError && <p className="auth__error">{getErrorMessage(reset.error)}</p>}
        <Button
          type="submit"
          loading={reset.isPending}
          disabled={!form.email.trim() || !form.otp.trim() || form.new_password.length < 8}
        >
          Reset password
        </Button>
      </form>
    </AuthCard>
  )
}
