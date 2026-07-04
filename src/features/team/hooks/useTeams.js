import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useToast } from '../../../hooks/useToast'
import { getErrorMessage } from '../../../lib/utils'
import * as teamApi from '../api/teamApi'

export function useTeams() {
  return useQuery({ queryKey: ['teams'], queryFn: teamApi.fetchTeams })
}

export function useTeam(teamId) {
  return useQuery({
    queryKey: ['team', teamId],
    queryFn: () => teamApi.fetchTeam(teamId),
    enabled: Boolean(teamId),
  })
}

export function useCreateTeam() {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: teamApi.createTeam,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teams'] })
      queryClient.invalidateQueries({ queryKey: ['activity'] })
      toast.success('Project created.')
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export function useUpdateTeam(teamId) {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: (payload) => teamApi.updateTeam(teamId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team', teamId] })
      queryClient.invalidateQueries({ queryKey: ['teams'] })
      toast.success('Saved.')
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

// Optimistic star toggle: updates the list/detail immediately, rolls back on error.
export function useStarTeam() {
  const queryClient = useQueryClient()
  const toast = useToast()
  return useMutation({
    mutationFn: ({ teamId, starred }) =>
      starred ? teamApi.starTeam(teamId) : teamApi.unstarTeam(teamId),
    onMutate: async ({ teamId, starred }) => {
      await queryClient.cancelQueries({ queryKey: ['teams'] })
      const prevList = queryClient.getQueryData(['teams'])
      const prevTeam = queryClient.getQueryData(['team', teamId])
      queryClient.setQueryData(['teams'], (old) =>
        Array.isArray(old) ? old.map((t) => (t.id === teamId ? { ...t, starred } : t)) : old,
      )
      if (prevTeam) queryClient.setQueryData(['team', teamId], { ...prevTeam, starred })
      return { prevList, prevTeam, teamId }
    },
    onError: (error, _vars, ctx) => {
      if (ctx?.prevList) queryClient.setQueryData(['teams'], ctx.prevList)
      if (ctx?.prevTeam) queryClient.setQueryData(['team', ctx.teamId], ctx.prevTeam)
      toast.error(getErrorMessage(error))
    },
    onSettled: (_data, _err, { teamId }) => {
      queryClient.invalidateQueries({ queryKey: ['teams'] })
      queryClient.invalidateQueries({ queryKey: ['team', teamId] })
    },
  })
}
