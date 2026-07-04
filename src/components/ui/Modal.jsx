import { useEffect, useId, useRef } from 'react'

import { cn } from '../../lib/utils'
import IconButton from './IconButton'
import { X } from 'lucide-react'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

// Accessible dialog: focus trap, ESC to close, body scroll lock, focus restore.
export default function Modal({ open, onClose, title, size = 'md', className, children }) {
  const dialogRef = useRef(null)
  const previouslyFocused = useRef(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return undefined

    previouslyFocused.current = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    // Move focus into the dialog.
    const node = dialogRef.current
    const focusables = node?.querySelectorAll(FOCUSABLE)
    ;(focusables?.[0] ?? node)?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose?.()
        return
      }
      if (event.key !== 'Tab') return
      const items = node?.querySelectorAll(FOCUSABLE)
      if (!items || items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      document.body.style.overflow = overflow
      previouslyFocused.current?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal__overlay" role="presentation" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        className={cn('modal', size === 'lg' && 'modal--lg', className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {title && (
          <header className="modal__head">
            <h2 id={titleId} className="modal__title">
              {title}
            </h2>
            <IconButton label="Close" onClick={onClose} className="modal__close">
              <X size={18} />
            </IconButton>
          </header>
        )}
        {children}
      </div>
    </div>
  )
}
