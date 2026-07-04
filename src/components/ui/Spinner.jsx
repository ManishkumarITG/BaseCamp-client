import { cn } from '../../lib/utils'

// Inline loading spinner. `onAccent` for use on a colored (primary) background.
export default function Spinner({ size = 16, onAccent = false, className }) {
  return (
    <span
      className={cn('spinner', onAccent && 'spinner--on-accent', className)}
      style={{ width: size, height: size }}
      role="status"
      aria-label="Loading"
    />
  )
}
