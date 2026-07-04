import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import * as cardApi from '../api/cardApi'

export function useCard(cardId) {
  return useQuery({
    queryKey: ['card', cardId],
    queryFn: () => cardApi.fetchCard(cardId),
    enabled: Boolean(cardId),
  })
}

export function useUpdateCard(cardId) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: (payload) => cardApi.updateCard(cardId, payload),
    onSuccess: (card) => {
      queryClient.setQueryData(['card', cardId], card)
      queryClient.invalidateQueries({ queryKey: ['board', card.team_id] })
      queryClient.invalidateQueries({ queryKey: ['timeline', cardId] })
      queryClient.invalidateQueries({ queryKey: ['activity'] })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

// Follow / unfollow the card (the "Notify me" toggle).
export function useSubscribe(cardId) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: (subscribe) =>
      subscribe ? cardApi.subscribeCard(cardId) : cardApi.unsubscribeCard(cardId),
    onSuccess: (card) => queryClient.setQueryData(['card', cardId], card),
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
