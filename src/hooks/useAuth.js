import { selectHasClass, selectIsAuthenticated, useAuthStore } from '../store/authStore'

// Shared, cross-feature convenience hook over the auth store.
export function useAuth() {
  const token = useAuthStore((s) => s.token)
  const user = useAuthStore((s) => s.user)
  const clearAuth = useAuthStore((s) => s.clearAuth)
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const hasClass = useAuthStore(selectHasClass)

  return { token, user, isAuthenticated, hasClass, logout: clearAuth }
}
