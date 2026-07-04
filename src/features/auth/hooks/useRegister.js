import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { registerRequest } from '../api/authApi'

// Registers a user, then sends them to verify their email (a code was emailed).
export function useRegister() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: registerRequest,
    onSuccess: (data) => {
      navigate('/verify-email', { state: { email: data.email } })
    },
  })
}
