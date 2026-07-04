import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { landingPath } from '../../../lib/utils'
import { useAuthStore } from '../../../store/authStore'
import { verifyEmail } from '../api/authApi'

// Confirms the email OTP, stores the returned session, and routes onward.
export function useVerifyEmail() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)

  return useMutation({
    mutationFn: verifyEmail,
    onSuccess: (data) => {
      setAuth({ token: data.access_token, user: data.user })
      navigate(landingPath(data.user), { replace: true })
    },
  })
}
