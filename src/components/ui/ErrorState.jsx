import { RefreshCw } from 'lucide-react'

import { getErrorMessage } from '../../lib/utils'
import Button from './Button'

// Inline error with an optional Retry affordance (for refetchable views).
export default function ErrorState({ error, onRetry, message }) {
  return (
    <div className="state-error" role="alert">
      <span>{message ?? getErrorMessage(error)}</span>
      {onRetry && (
        <Button variant="ghost" size="sm" onClick={onRetry}>
          <RefreshCw size={14} /> Retry
        </Button>
      )}
    </div>
  )
}
