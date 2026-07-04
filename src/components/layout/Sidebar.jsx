import { useMutation } from '@tanstack/react-query'
import {
  Boxes,
  FileText,
  Home,
  KanbanSquare,
  ListTodo,
  LogOut,
  Mail,
  Mountain,
} from 'lucide-react'
import { Fragment } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { updatePreferences } from '../../features/auth/api/authApi'
import { useMyClass } from '../../features/class/hooks/useMyClass'
import { useTeams } from '../../features/team/hooks/useTeams'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { useAuthStore } from '../../store/authStore'
import Avatar from '../ui/Avatar'
import Menu, { MenuItem, MenuSeparator } from '../ui/Menu'

// A single nav row in the rail. `active` controls the highlight + accent bar.
function NavRow({ to, icon: Icon, label, active, sub = false }) {
  return (
    <Link
      to={to}
      className={['rail-link', sub && 'rail-link--sub', active && 'is-active']
        .filter(Boolean)
        .join(' ')}
      aria-current={active ? 'page' : undefined}
    >
      <Icon size={sub ? 15 : 17} className="rail-link__icon" aria-hidden="true" />
      <span className="rail-link__name">{label}</span>
    </Link>
  )
}

// The persistent left rail ("trailhead"): brand, Home + per-team navigation, and
// the account menu pinned at the bottom. Replaces the old top/bottom chrome.
export default function Sidebar() {
  const { user, logout } = useAuth()
  const { data: classData } = useMyClass()
  const { data: teams } = useTeams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)
  const toast = useToast()

  const prefs = useMutation({
    mutationFn: updatePreferences,
    onSuccess: (updated) => {
      setUser(updated)
      toast.success(
        updated.digest_enabled ? 'Switched to digest emails.' : 'Switched to instant emails.',
      )
    },
  })

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const onHome = pathname === '/dashboard'

  return (
    <aside className="rail">
      <Link to="/dashboard" className="rail-brand">
        <span className="rail-brand__mark">
          <Mountain size={18} aria-hidden="true" />
        </span>
        <span style={{ minWidth: 0 }}>
          <span className="rail-brand__kicker">Basecamp</span>
          <span className="rail-brand__name">{classData?.class?.name || 'Basecamp'}</span>
        </span>
      </Link>

      <nav className="rail-scroll" aria-label="Primary">
        <div className="rail-section">
          <div className="rail-section__label">Workspace</div>
          <NavRow to="/dashboard" icon={Home} label="Home" active={onHome} />
        </div>

        <div className="rail-section">
          <div className="rail-section__label">Teams</div>
          {(teams ?? []).map((team) => {
            const base = `/teams/${team.id}`
            const teamActive = pathname === base || pathname.startsWith(`${base}/`)
            return (
              <Fragment key={team.id}>
                <NavRow to={base} icon={Boxes} label={team.name} active={pathname === base} />
                {teamActive && (
                  <div className="rail-subnav">
                    <NavRow
                      sub
                      to={`${base}/card-table`}
                      icon={KanbanSquare}
                      label="Card Table"
                      active={pathname.startsWith(`${base}/card-table`) || pathname.includes('/cards/')}
                    />
                    <NavRow
                      sub
                      to={`${base}/todos`}
                      icon={ListTodo}
                      label="To-dos"
                      active={pathname.startsWith(`${base}/todos`)}
                    />
                    <NavRow
                      sub
                      to={`${base}/docs`}
                      icon={FileText}
                      label="Docs & Files"
                      active={pathname.startsWith(`${base}/docs`)}
                    />
                  </div>
                )}
              </Fragment>
            )
          })}
          {teams && teams.length === 0 && <p className="rail-empty">No teams yet</p>}
        </div>
      </nav>

      <div className="rail-foot">
        <Menu
          align="up-left"
          trigger={
            <button type="button" className="rail-acct" aria-label="Account menu">
              <Avatar name={user?.name} email={user?.email} id={user?.id} size="sm" />
              <span className="rail-acct__meta">
                <span className="rail-acct__name">{user?.name}</span>
                <span className="rail-acct__email">{user?.email}</span>
              </span>
            </button>
          }
        >
          <div className="usermenu__head">
            <div className="usermenu__head-name">{user?.name}</div>
            <div className="usermenu__head-email">{user?.email}</div>
          </div>
          <MenuSeparator />
          <MenuItem
            icon={Mail}
            onClick={() => prefs.mutate({ digest_enabled: !user?.digest_enabled })}
          >
            Emails: {user?.digest_enabled ? 'digest' : 'instant'}
          </MenuItem>
          <MenuSeparator />
          <MenuItem icon={LogOut} onClick={handleLogout}>
            Log out
          </MenuItem>
        </Menu>
      </div>
    </aside>
  )
}
