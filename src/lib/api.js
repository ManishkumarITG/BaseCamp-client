import axios from 'axios'

import env from '../config/env'
import { useAuthStore } from '../store/authStore'

// The single configured axios instance used by every feature's api/ layer.
const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor: attach the JWT (if any) to every outgoing request.
api.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor: on 401, clear the stale session. Route guards then
// redirect to /login on the next render.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearAuth()
    }
    return Promise.reject(error)
  },
)

export default api
