import { cn } from '../../lib/utils'

// Loading placeholder block. Size via width/height props or className.
export default function Skeleton({ width, height = 16, radius, className, style }) {
  return (
    <span
      className={cn('skeleton', className)}
      style={{ width, height, borderRadius: radius, display: 'block', ...style }}
      aria-hidden="true"
    />
  )
}
