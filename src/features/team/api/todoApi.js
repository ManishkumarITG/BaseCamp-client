import api from '../../../lib/api'

export async function fetchTodos(teamId) {
  const { data } = await api.get(`/teams/${teamId}/todos`)
  return data
}

export async function createTodo(teamId, payload) {
  const { data } = await api.post(`/teams/${teamId}/todos`, payload)
  return data
}

export async function updateTodo(todoId, payload) {
  const { data } = await api.patch(`/todos/${todoId}`, payload)
  return data
}

export async function deleteTodo(todoId) {
  await api.delete(`/todos/${todoId}`)
}
