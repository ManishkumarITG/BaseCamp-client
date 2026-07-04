import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import * as boardApi from '../api/boardApi'

export function useBoard(teamId) {
  return useQuery({
    queryKey: ['board', teamId],
    queryFn: () => boardApi.fetchBoard(teamId),
    enabled: Boolean(teamId),
  })
}

export function useCreateCard(teamId) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: (payload) => boardApi.createCard(teamId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board', teamId] })
      queryClient.invalidateQueries({ queryKey: ['activity'] })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

// Optimistic move: the card jumps columns instantly, rolls back on failure.
export function useMoveCard(teamId) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: ({ cardId, column }) => boardApi.moveCard(cardId, column),
    onMutate: async ({ cardId, column }) => {
      await queryClient.cancelQueries({ queryKey: ['board', teamId] })
      const prev = queryClient.getQueryData(['board', teamId])
      queryClient.setQueryData(['board', teamId], (old) =>
        old
          ? { ...old, cards: old.cards.map((c) => (c.id === cardId ? { ...c, column } : c)) }
          : old,
      )
      return { prev }
    },
    onError: (error, _vars, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(['board', teamId], ctx.prev)
      toast.error(getErrorMessage(error))
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['board', teamId] }),
  })
}

export function useAddComment(teamId) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: (cardId) => boardApi.addComment(cardId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board', teamId] })
      queryClient.invalidateQueries({ queryKey: ['activity'] })
      toast.success('Comment added.')
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
