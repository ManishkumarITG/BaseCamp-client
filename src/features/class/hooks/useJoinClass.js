import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { useAuthStore } from '../../../store/authStore'
import { joinClass } from '../api/classApi'

// Joins a class as a member, patches the stored user, then routes to the dashboard.
export function useJoinClass() {
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)

  return useMutation({
    mutationFn: joinClass,
    onSuccess: (klass) => {
      const current = useAuthStore.getState().user
      setUser({ ...current, class_id: klass.class_id, class_role: 'member' })
      navigate('/dashboard', { replace: true })
    },
  })
}
