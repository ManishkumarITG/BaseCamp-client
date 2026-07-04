import { Link } from 'react-router-dom'

// A tool tile on the Team Space (Card Table, To-dos, Docs & Files).
export default function ToolCard({ to, title, icon: Icon, children }) {
  return (
    <Link to={to} className="tool-card">
      <h2 className="tool-card__title">
        <Icon size={18} aria-hidden="true" />
        {title}
      </h2>
      <div className="tool-card__preview">{children}</div>
    </Link>
  )
}
