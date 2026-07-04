import api from '../../../lib/api'

export async function fetchClassActivity() {
  const { data } = await api.get('/activity')
  return data
}

export async function fetchTeamActivity(teamId) {
  const { data } = await api.get(`/teams/${teamId}/activity`)
  return data
}
