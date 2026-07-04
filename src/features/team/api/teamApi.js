import api from '../../../lib/api'

export async function fetchTeams() {
  const { data } = await api.get('/teams')
  return data
}

export async function fetchTeam(teamId) {
  const { data } = await api.get(`/teams/${teamId}`)
  return data
}

export async function createTeam(payload) {
  const { data } = await api.post('/teams', payload)
  return data
}

export async function updateTeam(teamId, payload) {
  const { data } = await api.patch(`/teams/${teamId}`, payload)
  return data
}

export async function starTeam(teamId) {
  const { data } = await api.post(`/teams/${teamId}/star`)
  return data
}

export async function unstarTeam(teamId) {
  const { data } = await api.delete(`/teams/${teamId}/star`)
  return data
}

export async function addTeamMember(teamId, { userId, role }) {
  const { data } = await api.post(`/teams/${teamId}/members`, { user_id: userId, role })
  return data
}
