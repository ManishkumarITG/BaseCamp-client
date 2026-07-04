import { cn } from '../../lib/utils'
import Spinner from './Spinner'

// Design-system button.
// variant: primary | secondary | ghost | danger.  size: md | sm.
// `loading` shows a spinner and disables the button; `icon` for icon-only.
export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon = false,
  block = false,
  className,
  type = 'button',
  disabled,
  children,
  ...props
}) {
  const onAccent = variant === 'primary' || variant === 'danger'
  return (
    <button
      type={type}
      className={cn(
        'btn',
        `btn--${variant}`,
        size === 'sm' && 'btn--sm',
        icon && 'btn--icon',
        block && 'btn--block',
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner size={14} onAccent={onAccent} className="btn__spinner" />}
      {children}
    </button>
  )
}
