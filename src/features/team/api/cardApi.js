import api from '../../../lib/api'

export async function fetchCard(cardId) {
  const { data } = await api.get(`/cards/${cardId}`)
  return data
}

export async function updateCard(cardId, payload) {
  const { data } = await api.patch(`/cards/${cardId}`, payload)
  return data
}

export async function subscribeCard(cardId) {
  const { data } = await api.post(`/cards/${cardId}/subscribe`)
  return data
}

export async function unsubscribeCard(cardId) {
  const { data } = await api.delete(`/cards/${cardId}/subscribe`)
  return data
}
