import { getAvatarColor, getInitials } from '../../lib/avatar'
import { cn } from '../../lib/utils'

// Colored-initials avatar derived deterministically from name/email.
export default function Avatar({ name, email, id, size = 'md', className }) {
  const initials = getInitials(name, email)
  const color = getAvatarColor(id || email || name || '')
  return (
    <span
      className={cn('avatar', `avatar--${size}`, className)}
      style={{ background: color }}
      title={name || email}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}
