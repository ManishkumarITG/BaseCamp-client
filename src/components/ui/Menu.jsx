import { cloneElement, useEffect, useRef, useState } from 'react'

import { cn } from '../../lib/utils'

// Dropdown menu. Pass the trigger element; render items as children (MenuItem,
// MenuSeparator, MenuLabel). Closes on outside click, ESC, or item activation.
export default function Menu({ trigger, align = 'right', children }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onDocClick = (e) => {
      if (!containerRef.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const triggerEl = cloneElement(trigger, {
    onClick: (e) => {
      trigger.props.onClick?.(e)
      setOpen((v) => !v)
    },
    'aria-haspopup': 'menu',
    'aria-expanded': open,
  })

  return (
    <div className="menu" ref={containerRef}>
      {triggerEl}
      {open && (
        <div
          role="menu"
          className={cn('menu__panel', `menu__panel--${align}`)}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  )
}

export function MenuItem({ icon: Icon, danger = false, disabled = false, onClick, children }) {
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      className={cn('menu__item', danger && 'menu__item--danger')}
      onClick={onClick}
    >
      {Icon && <Icon size={15} aria-hidden="true" />}
      {children}
    </button>
  )
}

export function MenuSeparator() {
  return <div className="menu__sep" role="separator" />
}

export function MenuLabel({ children }) {
  return <div className="menu__label">{children}</div>
}
