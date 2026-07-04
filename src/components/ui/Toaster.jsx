import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'

import { useToastStore } from '../../store/toastStore'
import { cn } from '../../lib/utils'

const ICONS = { success: CheckCircle2, error: AlertCircle, info: Info }

// Global toast outlet. Mounted once in providers. Reads the toast store.
export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts)
  const remove = useToastStore((s) => s.remove)

  if (toasts.length === 0) return null

  return (
    <div className="toaster" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.variant] ?? Info
        return (
          <div key={toast.id} className="toast">
            <Icon size={18} className={cn('toast__icon', `toast__icon--${toast.variant}`)} aria-hidden="true" />
            <div className="toast__body">{toast.message}</div>
            <button
              type="button"
              className="toast__close"
              onClick={() => remove(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
