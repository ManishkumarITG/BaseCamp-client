import api from '../../../lib/api'

export async function fetchDocs(teamId) {
  const { data } = await api.get(`/teams/${teamId}/docs`)
  return data
}

export async function createDoc(teamId, payload) {
  const { data } = await api.post(`/teams/${teamId}/docs`, payload)
  return data
}

export async function deleteDoc(docId) {
  await api.delete(`/docs/${docId}`)
}
