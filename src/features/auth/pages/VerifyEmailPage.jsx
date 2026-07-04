import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import { resendOtp } from '../api/authApi'
import AuthCard from '../components/AuthCard'
import { useVerifyEmail } from '../hooks/useVerifyEmail'

export default function VerifyEmailPage() {
  const location = useLocation()
  const toast = useToast()
  const [email, setEmail] = useState(location.state?.email || '')
  const [otp, setOtp] = useState('')
  const verify = useVerifyEmail()
  const resend = useMutation({
    mutationFn: () => resendOtp(email),
    onSuccess: () => toast.success('A new code is on its way.'),
    onError: (e) => toast.error(getErrorMessage(e)),
  })

  const submit = (e) => {
    e.preventDefault()
    verify.mutate({ email: email.trim(), otp: otp.trim() })
  }

  return (
    <AuthCard
      title="Verify your email"
      subtitle="Enter the 6-digit code we emailed you to activate your account."
    >
      <form className="auth__form" onSubmit={submit}>
        {!location.state?.email && (
          <Input
            id="email"
            type="email"
            label="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        )}
        <Input
          id="otp"
          label="Verification code"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="123456"
          required
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
        {verify.isError && <p className="auth__error">{getErrorMessage(verify.error)}</p>}
        <Button type="submit" loading={verify.isPending} disabled={!email.trim() || !otp.trim()}>
          Verify &amp; continue
        </Button>
      </form>
      <div className="auth__footer">
        Didn&apos;t get it?{' '}
        <button type="button" className="linklike" onClick={() => resend.mutate()} disabled={!email.trim()}>
          Resend code
        </button>
      </div>
    </AuthCard>
  )
}
