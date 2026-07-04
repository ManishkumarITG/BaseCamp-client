import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'

import env from '../../../config/env'
import { useAuthStore } from '../../../store/authStore'

// Subscribes to the team's WebSocket. On any broadcast event (comment added,
// card moved, etc.) it invalidates the affected queries so the UI updates live
// across all connected clients. Reconnects with a short backoff.
export function useTeamSocket(teamId) {
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!teamId) return undefined
    const token = useAuthStore.getState().token
    if (!token) return undefined

    const httpBase = env.apiBaseUrl.replace(/\/+$/, '')
    const wsUrl = `${httpBase.replace(/^http/, 'ws')}/ws/teams/${teamId}?token=${encodeURIComponent(token)}`

    let socket
    let closed = false
    let retryTimer

    const handle = (event) => {
      let msg
      try {
        msg = JSON.parse(event.data)
      } catch {
        return
      }
      if (msg.cardId) {
        queryClient.invalidateQueries({ queryKey: ['timeline', msg.cardId] })
        queryClient.invalidateQueries({ queryKey: ['card', msg.cardId] })
      }
      queryClient.invalidateQueries({ queryKey: ['board', teamId] })
      queryClient.invalidateQueries({ queryKey: ['activity'] })
    }

    const connect = () => {
      socket = new WebSocket(wsUrl)
      socket.onmessage = handle
      socket.onclose = () => {
        if (!closed) retryTimer = setTimeout(connect, 2000)
      }
    }
    connect()

    return () => {
      closed = true
      clearTimeout(retryTimer)
      socket?.close()
    }
  }, [teamId, queryClient])
}
