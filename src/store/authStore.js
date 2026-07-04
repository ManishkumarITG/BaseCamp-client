import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Holds the JWT and the current user. Persisted to localStorage so a refresh
// keeps the session. The axios interceptor in lib/api.js reads the token here.
export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: ({ token, user }) => set({ token, user }),
      setUser: (user) => set({ user }),
      clearAuth: () => set({ token: null, user: null }),
    }),
    { name: 'basecamp-auth' },
  ),
)

export const selectIsAuthenticated = (state) => Boolean(state.token)
export const selectHasClass = (state) => Boolean(state.user?.class_id)
