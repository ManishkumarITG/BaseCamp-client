import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { useAuthStore } from '../../../store/authStore'
import { makeClass } from '../api/classApi'

// Creates a class, patches the stored user to reflect the new membership/role,
// then routes to the dashboard (where the Class ID + invitation code are shown).
export function useMakeClass() {
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)

  return useMutation({
    mutationFn: makeClass,
    onSuccess: (klass) => {
      const current = useAuthStore.getState().user
      setUser({ ...current, class_id: klass.class_id, class_role: 'super_admin' })
      navigate('/dashboard', { replace: true })
    },
  })
}
