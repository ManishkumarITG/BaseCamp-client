import { Plus, UserPlus } from 'lucide-react'
import { useState } from 'react'

import InviteModal from '../../class/components/InviteModal'
import CreateProjectModal from '../../team/components/CreateProjectModal'

function Action({ icon: Icon, children, onClick }) {
  return (
    <button type="button" className="quick-action" onClick={onClick}>
      <Icon size={16} className="quick-action__icon" aria-hidden="true" />
      {children}
    </button>
  )
}

// Home quick actions (Super-Admin capabilities).
export default function QuickActions({ klass }) {
  const [createOpen, setCreateOpen] = useState(false)
  const [inviteOpen, setInviteOpen] = useState(false)

  return (
    <div className="home__actions">
      <Action icon={Plus} onClick={() => setCreateOpen(true)}>
        Make a new project
      </Action>
      <Action icon={UserPlus} onClick={() => setInviteOpen(true)}>
        Invite people to the account
      </Action>

      <CreateProjectModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <InviteModal open={inviteOpen} onClose={() => setInviteOpen(false)} klass={klass} />
    </div>
  )
}
