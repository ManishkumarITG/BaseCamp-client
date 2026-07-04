import api from '../../../lib/api'

// All auth network calls go through the shared axios instance.

export async function registerRequest(payload) {
  const { data } = await api.post('/auth/register', payload)
  return data
}

export async function loginRequest(payload) {
  const { data } = await api.post('/auth/login', payload)
  return data
}

export async function fetchCurrentUser() {
  const { data } = await api.get('/auth/me')
  return data
}

export async function verifyEmail(payload) {
  const { data } = await api.post('/auth/verify-email', payload)
  return data
}

export async function resendOtp(email) {
  const { data } = await api.post('/auth/resend-otp', { email })
  return data
}

export async function forgotPassword(email) {
  const { data } = await api.post('/auth/forgot-password', { email })
  return data
}

export async function resetPassword(payload) {
  const { data } = await api.post('/auth/reset-password', payload)
  return data
}

export async function updatePreferences(payload) {
  const { data } = await api.patch('/auth/me', payload)
  return data
}
