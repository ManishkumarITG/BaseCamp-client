import ContextBar from './ContextBar'
import Sidebar from './Sidebar'

// The authenticated workspace frame: a persistent left rail (navigation +
// account) beside the work area, which carries a slim context bar on top.
export default function BasecampShell({ children }) {
  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Sidebar />
      <div className="workspace">
        <ContextBar />
        <main id="main-content" className="workspace__inner">
          {children}
        </main>
      </div>
    </div>
  )
}
