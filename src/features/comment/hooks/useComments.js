import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import * as commentApi from '../api/commentApi'

export function useTimeline(cardId) {
  return useQuery({
    queryKey: ['timeline', cardId],
    queryFn: () => commentApi.fetchTimeline(cardId),
    enabled: Boolean(cardId),
  })
}

// Shared wiring: comment mutations refresh the timeline, the card (comment_count),
// the board, and the activity feeds.
function useCommentMutation(cardId, teamId, mutationFn, successMessage) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['timeline', cardId] })
      queryClient.invalidateQueries({ queryKey: ['card', cardId] })
      if (teamId) queryClient.invalidateQueries({ queryKey: ['board', teamId] })
      queryClient.invalidateQueries({ queryKey: ['activity'] })
      if (successMessage) toast.success(successMessage)
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useCreateComment(cardId, teamId) {
  return useCommentMutation(cardId, teamId, ({ bodyHtml, mentionIds }) =>
    commentApi.createComment(cardId, bodyHtml, mentionIds),
  )
}

export function useEditComment(cardId, teamId) {
  return useCommentMutation(cardId, teamId, ({ commentId, bodyHtml }) =>
    commentApi.editComment(commentId, bodyHtml),
  )
}

export function useDeleteComment(cardId, teamId) {
  return useCommentMutation(
    cardId,
    teamId,
    (commentId) => commentApi.deleteComment(commentId),
    'Comment deleted.',
  )
}

export function useReactComment(cardId, teamId) {
  return useCommentMutation(cardId, teamId, ({ commentId, emoji }) =>
    commentApi.reactComment(commentId, emoji),
  )
}
