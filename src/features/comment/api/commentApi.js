import api from '../../../lib/api'

export async function fetchTimeline(cardId) {
  const { data } = await api.get(`/cards/${cardId}/timeline`)
  return data
}

export async function createComment(cardId, bodyHtml, mentionIds = []) {
  const { data } = await api.post(`/cards/${cardId}/comments`, {
    body_html: bodyHtml,
    mention_ids: mentionIds,
  })
  return data
}

export async function editComment(commentId, bodyHtml) {
  const { data } = await api.patch(`/comments/${commentId}`, { body_html: bodyHtml })
  return data
}

export async function deleteComment(commentId) {
  const { data } = await api.delete(`/comments/${commentId}`)
  return data
}

export async function reactComment(commentId, emoji) {
  const { data } = await api.post(`/comments/${commentId}/reactions`, { emoji })
  return data
}
