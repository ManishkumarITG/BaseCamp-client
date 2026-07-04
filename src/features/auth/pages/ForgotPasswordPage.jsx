import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { getErrorMessage } from '../../../lib/utils'
import { forgotPassword } from '../api/authApi'
import AuthCard from '../components/AuthCard'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const request = useMutation({
    mutationFn: () => forgotPassword(email.trim()),
    onSuccess: () => navigate('/reset-password', { state: { email: email.trim() } }),
  })

  const submit = (e) => {
    e.preventDefault()
    request.mutate()
  }

  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset code."
      footer={<Link to="/login">← Back to log in</Link>}
    >
      <form className="auth__form" onSubmit={submit}>
        <Input
          id="email"
          type="email"
          label="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {request.isError && <p className="auth__error">{getErrorMessage(request.error)}</p>}
        <Button type="submit" loading={request.isPending} disabled={!email.trim()}>
          Send reset code
        </Button>
      </form>
    </AuthCard>
  )
}
