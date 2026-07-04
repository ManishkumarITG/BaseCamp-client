import { useToastStore } from '../store/toastStore'

// Convenience hook: toast.success(...) / toast.error(...) / toast.info(...).
export function useToast() {
  const push = useToastStore((s) => s.push)
  return {
    success: (message, opts) => push({ message, variant: 'success', ...opts }),
    error: (message, opts) => push({ message, variant: 'error', ...opts }),
    info: (message, opts) => push({ message, variant: 'info', ...opts }),
  }
}
