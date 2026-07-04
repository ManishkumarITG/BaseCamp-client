import api from '../../../lib/api'

export async function fetchBoard(teamId) {
  const { data } = await api.get(`/teams/${teamId}/board`)
  return data
}

export async function createCard(teamId, payload) {
  const { data } = await api.post(`/teams/${teamId}/cards`, payload)
  return data
}

export async function moveCard(cardId, column) {
  const { data } = await api.patch(`/cards/${cardId}`, { column })
  return data
}

export async function addComment(cardId) {
  const { data } = await api.post(`/cards/${cardId}/comments`, {})
  return data
}
