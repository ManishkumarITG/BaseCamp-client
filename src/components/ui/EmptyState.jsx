// Purposeful empty state: icon + one line of copy + (optional) primary action.
export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty">
      {Icon && (
        <span className="empty__icon">
          <Icon size={22} aria-hidden="true" />
        </span>
      )}
      <p className="empty__title">{title}</p>
      {description && <p className="empty__text">{description}</p>}
      {action && <div className="empty__action">{action}</div>}
    </div>
  )
}
