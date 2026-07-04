import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

import Modal from '../../../components/ui/Modal'
import { useToast } from '../../../hooks/useToast'

function CodeRow({ label, value }) {
  const toast = useToast()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(value)
      setCopied(true)
      toast.success(`${label} copied.`)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      toast.error('Could not copy to clipboard.')
    }
  }

  return (
    <div className="code-row">
      <span className="code-row__label">{label}</span>
      <code className="code-row__value">{value}</code>
      <button type="button" className="linklike code-row__copy" onClick={copy}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}

// Shows the class's shareable credentials so a Super Admin can invite people.
export default function InviteModal({ open, onClose, klass }) {
  return (
    <Modal open={open} onClose={onClose} title="Invite people to the account">
      <p className="muted" style={{ marginTop: 0 }}>
        Share these with people you want to add. They sign up, then choose “Join class”.
      </p>
      <CodeRow label="Class ID" value={klass?.class_id || ''} />
      <CodeRow label="Invitation code" value={klass?.invitation_code || ''} />
    </Modal>
  )
}
