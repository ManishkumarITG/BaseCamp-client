import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import * as todoApi from '../api/todoApi'

export function useTodos(teamId) {
  return useQuery({
    queryKey: ['todos', teamId],
    queryFn: () => todoApi.fetchTodos(teamId),
    enabled: Boolean(teamId),
  })
}

function useTodoMutation(teamId, mutationFn) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos', teamId] }),
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useCreateTodo(teamId) {
  return useTodoMutation(teamId, (payload) => todoApi.createTodo(teamId, payload))
}

export function useUpdateTodo(teamId) {
  return useTodoMutation(teamId, ({ todoId, ...payload }) => todoApi.updateTodo(todoId, payload))
}

export function useDeleteTodo(teamId) {
  return useTodoMutation(teamId, (todoId) => todoApi.deleteTodo(todoId))
}
