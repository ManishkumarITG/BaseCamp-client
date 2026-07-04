import { MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'

import Avatar from '../../../components/ui/Avatar'
import AvatarStack from '../../../components/ui/AvatarStack'
import { pluralize, timeAgo } from '../../../lib/utils'

// Friendly timeline shared by Home (class scope) and Team Space (team scope).
export default function ActivityFeed({ title = 'Most recent activity', feed }) {
  const items = feed?.items ?? []
  const activeUsers = feed?.active_users ?? []

  return (
    <div>
      <div className="feed__head">
        <h2 className="feed__title">{title}</h2>
      </div>

      {items.length === 0 ? (
        <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
          No activity yet. As people add cards and comment, it shows up here.
        </p>
      ) : (
        <ul className="feed">
          {items.map((item) => (
            <li key={item.id} className="feed__item">
              <MessageSquare size={14} className="feed__icon" aria-hidden="true" />
              <div>
                <span className="feed__time">{timeAgo(item.created_at)}</span>
                <span className="feed__text">
                  <Avatar size="sm" name={item.actor_name} id={item.actor_id} />
                  <span className="feed__actor">{item.actor_name}</span>{' '}
                  <span className="feed__context">{item.verb}</span>{' '}
                  {item.team_id ? (
                    <Link className="feed__target" to={`/teams/${item.team_id}`}>
                      {item.target_title}
                    </Link>
                  ) : (
                    <span className="feed__target">{item.target_title}</span>
                  )}
                  {item.team_name && <span className="feed__context"> · {item.team_name}</span>}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {activeUsers.length > 0 && (
        <div className="feed__active">
          <div className="feed__active-label">
            {pluralize(activeUsers.length, 'person', 'people')} active in {feed.active_window_label}
          </div>
          <AvatarStack people={activeUsers} max={8} />
        </div>
      )}
    </div>
  )
}
