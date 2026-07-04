import { useState } from 'react'

import Button from './Button'
import Input from './Input'
import Modal from './Modal'

// Confirmation dialog built on Modal. For irreversible actions pass
// `confirmText` to require the user to type a phrase before the action enables.
export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  variant = 'danger',
  confirmText,
  loading = false,
}) {
  const [typed, setTyped] = useState('')
  const blocked = confirmText ? typed.trim() !== confirmText : false

  const handleConfirm = () => {
    if (blocked) return
    onConfirm?.()
  }

  return (
    <Modal open={open} onClose={onClose} title={title}>
      {description && <p className="muted" style={{ marginTop: 0 }}>{description}</p>}
      {confirmText && (
        <Input
          label={`Type "${confirmText}" to confirm`}
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          autoComplete="off"
        />
      )}
      <div className="modal__footer">
        <Button variant="ghost" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button variant={variant} onClick={handleConfirm} disabled={blocked} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
