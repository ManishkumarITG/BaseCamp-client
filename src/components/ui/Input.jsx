import { useId } from 'react'

import { cn } from '../../lib/utils'

// Design-system labelled input with optional hint and error text.
// Spreads native input props (value, onChange, type, ...).
export default function Input({ label, id, hint, error, className, ...props }) {
  const reactId = useId()
  const inputId = id || reactId
  const hintId = hint ? `${inputId}-hint` : undefined
  const errorId = error ? `${inputId}-error` : undefined

  return (
    <div className="field">
      {label && (
        <label className="field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn('field__input', error && 'field__input--invalid', className)}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={cn(errorId, hintId) || undefined}
        {...props}
      />
      {error ? (
        <span id={errorId} className="field__error">
          {error}
        </span>
      ) : (
        hint && (
          <span id={hintId} className="field__hint">
            {hint}
          </span>
        )
      )}
    </div>
  )
}
