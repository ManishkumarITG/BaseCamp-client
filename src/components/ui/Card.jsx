import { cn } from '../../lib/utils'

// Surface container. Optional title/subtitle header with an actions slot.
export default function Card({ title, subtitle, actions, className, children, ...props }) {
  const hasHeader = title || actions
  return (
    <section className={cn('card', className)} {...props}>
      {hasHeader && (
        <header className="card__header">
          <div>
            {title && <h2 className="card__title">{title}</h2>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  )
}
