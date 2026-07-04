import { useQuery } from '@tanstack/react-query'

import { fetchMyClass } from '../api/classApi'

// Loads the current user's class overview (class + members + teams).
export function useMyClass() {
  return useQuery({
    queryKey: ['my-class'],
    queryFn: fetchMyClass,
  })
}
