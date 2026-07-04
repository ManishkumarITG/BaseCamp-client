import { cn } from '../../lib/utils'

// Accessible tablist. `tabs` = [{ id, label, icon? }]; controlled via value/onChange.
export default function Tabs({ tabs, value, onChange }) {
  const onKeyDown = (event) => {
    const idx = tabs.findIndex((t) => t.id === value)
    if (event.key === 'ArrowRight') {
      onChange(tabs[(idx + 1) % tabs.length].id)
    } else if (event.key === 'ArrowLeft') {
      onChange(tabs[(idx - 1 + tabs.length) % tabs.length].id)
    }
  }

  return (
    <div className="tabs" role="tablist" onKeyDown={onKeyDown}>
      {tabs.map((tab) => {
        const active = tab.id === value
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            className={cn('tab', active && 'tab--active')}
            onClick={() => onChange(tab.id)}
          >
            {Icon && <Icon size={15} aria-hidden="true" />}
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
