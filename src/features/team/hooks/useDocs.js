import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import * as docApi from '../api/docApi'

export function useDocs(teamId) {
  return useQuery({
    queryKey: ['docs', teamId],
    queryFn: () => docApi.fetchDocs(teamId),
    enabled: Boolean(teamId),
  })
}

function useDocMutation(teamId, mutationFn) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['docs', teamId] })
      queryClient.invalidateQueries({ queryKey: ['activity'] })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useCreateDoc(teamId) {
  return useDocMutation(teamId, (payload) => docApi.createDoc(teamId, payload))
}

export function useDeleteDoc(teamId) {
  return useDocMutation(teamId, (docId) => docApi.deleteDoc(docId))
}
