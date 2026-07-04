import { cn } from '../../lib/utils'

// Generic pill badge. `tone`: neutral | accent | success | warning | danger.
export default function Badge({ tone = 'neutral', className, children, ...props }) {
  return (
    <span className={cn('badge', `badge--${tone}`, className)} {...props}>
      {children}
    </span>
  )
}
