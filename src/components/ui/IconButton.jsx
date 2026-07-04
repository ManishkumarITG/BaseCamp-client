import { cn } from '../../lib/utils'

// Icon-only button. `label` is required for accessibility (becomes aria-label).
export default function IconButton({ label, className, type = 'button', children, ...props }) {
  return (
    <button type={type} className={cn(className)} aria-label={label} title={label} {...props}>
      {children}
    </button>
  )
}
