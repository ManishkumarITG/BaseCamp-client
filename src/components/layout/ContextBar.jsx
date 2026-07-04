import { useLocation } from 'react-router-dom'

import { useMyClass } from '../../features/class/hooks/useMyClass'
import { useToast } from '../../hooks/useToast'

// Map the current path to a human section label for the breadcrumb.
function sectionLabel(pathname) {
  if (pathname === '/dashboard') return 'Home'
  if (pathname.includes('/card-table') || pathname.includes('/cards/')) return 'Card Table'
  if (pathname.includes('/todos')) return 'To-dos'
  if (pathname.includes('/docs')) return 'Docs & Files'
  if (pathname.startsWith('/teams/')) return 'Team'
  return ''
}

// The slim bar atop the work area: where-am-I breadcrumb on the left, the
// jump hint and Pings on the right. Wayfinding without the old top chrome.
export default function ContextBar() {
  const { pathname } = useLocation()
  const { data } = useMyClass()
  const toast = useToast()

  const section = sectionLabel(pathname)

  return (
    <header className="ctxbar">
      <div className="ctxbar__crumb">
        <b>{data?.class?.name || 'Basecamp'}</b>
        {section && (
          <>
            <span className="ctxbar__sep" aria-hidden="true">
              /
            </span>
            <span>{section}</span>
          </>
        )}
      </div>

      <div className="ctxbar__right">
        <span className="ctxbar__hint">
          Press <span className="kbd">Shift</span> <span className="kbd">J</span> to jump
        </span>
        <button
          type="button"
          className="ctxbar__pings"
          onClick={() => toast.info('Pings is coming soon.')}
        >
          <span className="ctxbar__pings-dot" aria-hidden="true" />
          Pings
        </button>
      </div>
    </header>
  )
}
