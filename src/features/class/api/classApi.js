import api from '../../../lib/api'

// ---------------------------------------------------------------------------
// REAL endpoints (exist in the backend today — see API contract §4)
// ---------------------------------------------------------------------------
export async function makeClass(payload) {
  const { data } = await api.post('/classes', payload)
  return data
}

export async function joinClass(payload) {
  const { data } = await api.post('/classes/join', payload)
  return data
}

export async function fetchMyClass() {
  const { data } = await api.get('/classes/me')
  return data
}

// ---------------------------------------------------------------------------
// PROPOSED endpoints (NOT yet implemented server-side — see "Backend additions
// required" in the notes). Wired so the UI is complete; they will 404 until the
// backend adds them. Controls that use these are flagged in the UI.
// ---------------------------------------------------------------------------

// PATCH /classes  { name }  ->  ClassPublic
export async function renameClass(payload) {
  const { data } = await api.patch('/classes', payload)
  return data
}

// POST /classes/invite-code/rotate  ->  ClassPublic (new invitation_code)
export async function regenerateInviteCode() {
  const { data } = await api.post('/classes/invite-code/rotate')
  return data
}

// DELETE /classes/members/{user_id}  ->  204
export async function removeClassMember(userId) {
  const { data } = await api.delete(`/classes/members/${userId}`)
  return data
}

// POST /classes/transfer-ownership  { user_id }  ->  ClassPublic
export async function transferOwnership(userId) {
  const { data } = await api.post('/classes/transfer-ownership', { user_id: userId })
  return data
}

// DELETE /classes  ->  204
export async function deleteClass() {
  const { data } = await api.delete('/classes')
  return data
}
