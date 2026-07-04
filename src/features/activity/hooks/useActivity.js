import { useQuery } from '@tanstack/react-query'

import * as activityApi from '../api/activityApi'

export function useClassActivity() {
  return useQuery({ queryKey: ['activity', 'class'], queryFn: activityApi.fetchClassActivity })
}

export function useTeamActivity(teamId) {
  return useQuery({
    queryKey: ['activity', 'team', teamId],
    queryFn: () => activityApi.fetchTeamActivity(teamId),
    enabled: Boolean(teamId),
  })
}
