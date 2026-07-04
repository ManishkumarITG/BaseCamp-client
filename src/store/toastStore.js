import { create } from 'zustand'

// Ephemeral toast notifications. Client-only UI state, so it lives in a small
// Zustand store (consistent with the project's state conventions).
let nextId = 0

export const useToastStore = create((set, get) => ({
  toasts: [],
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  push: ({ message, variant = 'info', duration = 4000 }) => {
    nextId += 1
    const id = nextId
    set((s) => ({ toasts: [...s.toasts, { id, message, variant }] }))
    if (duration) {
      setTimeout(() => get().remove(id), duration)
    }
    return id
  },
}))
