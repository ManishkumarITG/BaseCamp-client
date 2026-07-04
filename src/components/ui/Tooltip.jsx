import { useId, useState } from 'react'

// Lightweight tooltip for hints (e.g. on disabled "coming soon" controls).
// Shows on hover and keyboard focus; content is exposed via aria-describedby.
export default function Tooltip({ label, children }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <span
      className="tooltip"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={id}>{children}</span>
      {open && (
        <span role="tooltip" id={id} className="tooltip__bubble">
          {label}
        </span>
      )}
    </span>
  )
}
