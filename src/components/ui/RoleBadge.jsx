import { Shield, ShieldCheck, User } from 'lucide-react'

import { cn } from '../../lib/utils'

// Consistent role badge used wherever a person appears.
// Accepts class roles ("super_admin" | "member") and team roles ("admin" | "member").
const ROLES = {
  super_admin: { label: 'Super Admin', tone: 'super_admin', Icon: ShieldCheck },
  admin: { label: 'Admin', tone: 'admin', Icon: Shield },
  member: { label: 'Member', tone: 'member', Icon: User },
}

export default function RoleBadge({ role = 'member', withIcon = true, className }) {
  const { label, tone, Icon } = ROLES[role] ?? ROLES.member
  return (
    <span className={cn('badge', `badge--${tone}`, className)}>
      {withIcon && <Icon size={12} aria-hidden="true" />}
      {label}
    </span>
  )
}
