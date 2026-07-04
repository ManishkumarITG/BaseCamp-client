import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { landingPath } from '../../../lib/utils'
import { useAuthStore } from '../../../store/authStore'
import { loginRequest } from '../api/authApi'

// Logs a user in, stores the token + user, and routes to onboarding or dashboard.
export function useLogin() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)

  return useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      setAuth({ token: data.access_token, user: data.user })
      navigate(landingPath(data.user), { replace: true })
    },
  })
}
