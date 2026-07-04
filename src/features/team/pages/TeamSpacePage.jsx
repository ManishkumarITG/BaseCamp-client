import { Bell, FileText, KanbanSquare, ListTodo, Users } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

import ErrorState from '../../../components/ui/ErrorState'
import Skeleton from '../../../components/ui/Skeleton'
import { cn, pluralize } from '../../../lib/utils'
import ActivityFeed from '../../activity/components/ActivityFeed'
import { useTeamActivity } from '../../activity/hooks/useActivity'
import StarButton from '../components/StarButton'
import ToolCard from '../components/ToolCard'
import { useBoard } from '../hooks/useBoard'
import { useDocs } from '../hooks/useDocs'
import { useTeam } from '../hooks/useTeams'
import { useTodos } from '../hooks/useTodos'

function NotificationsToggle() {
  const [on, setOn] = useState(true)
  return (
    <button
      type="button"
      className={cn('notif-toggle', on && 'notif-toggle--on')}
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
    >
      <Bell size={14} aria-hidden="true" />
      Notifications {on ? 'on' : 'off'}
    </button>
  )
}

export default function TeamSpacePage() {
  const { teamId } = useParams()
  const { data: team, isLoading, isError, error, refetch } = useTeam(teamId)
  const activity = useTeamActivity(teamId)
  const board = useBoard(teamId)
  const todos = useTodos(teamId)
  const docs = useDocs(teamId)

  if (isLoading) {
    return (
      <div className="team-space">
        <Skeleton width="40%" height={28} />
        <Skeleton width="80%" height={14} style={{ marginTop: 16 }} />
        <Skeleton width="100%" height={200} style={{ marginTop: 32 }} />
      </div>
    )
  }
  if (isError) return <ErrorState error={error} onRetry={refetch} />

  const cards = board.data?.cards ?? []
  const todoItems = todos.data ?? []
  const docItems = docs.data ?? []

  return (
    <div className="team-space">
      <div className="page-strip">
        <div className="page-strip__left">
          <span className="page-strip__chip">
            <Users size={14} aria-hidden="true" />
            {pluralize(team.member_count, 'person', 'people')}
          </span>
        </div>
        <div className="page-strip__right">
          <NotificationsToggle />
        </div>
      </div>

      <h1 className="team-space__title">
        {team.name}
        <StarButton team={team} size={22} />
      </h1>
      {team.description && <p className="team-space__desc">{team.description}</p>}

      <div className="team-space__feed">
        {activity.isLoading ? (
          <Skeleton width="100%" height={80} />
        ) : (
          <ActivityFeed title="Recent activity" feed={activity.data} />
        )}
      </div>

      <div className="tools-grid">
        <ToolCard to={`/teams/${teamId}/card-table`} title="Card Table" icon={KanbanSquare}>
          {cards.length === 0 ? (
            <span className="tool-card__empty">No cards yet.</span>
          ) : (
            <div>
              {cards.slice(0, 4).map((c) => (
                <div key={c.id} className="tool-prev-row">
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: 'var(--color-col-violet)',
                    }}
                  />
                  {c.title}
                </div>
              ))}
              <span className="tool-card__empty">{pluralize(cards.length, 'card')} total</span>
            </div>
          )}
        </ToolCard>

        <ToolCard to={`/teams/${teamId}/todos`} title="To-dos" icon={ListTodo}>
          {todoItems.length === 0 ? (
            <span className="tool-card__empty">No to-dos yet.</span>
          ) : (
            todoItems.slice(0, 5).map((t) => (
              <div key={t.id} className="tool-prev-row">
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    border: '2px solid var(--color-col-green)',
                    background: t.done ? 'var(--color-col-green)' : 'transparent',
                  }}
                />
                {t.title}
              </div>
            ))
          )}
        </ToolCard>

        <ToolCard to={`/teams/${teamId}/docs`} title="Docs & Files" icon={FileText}>
          {docItems.length === 0 ? (
            <span className="tool-card__empty">No documents yet.</span>
          ) : (
            docItems.slice(0, 5).map((d) => (
              <div key={d.id} className="tool-prev-row">
                <FileText size={14} aria-hidden="true" />
                {d.title}
              </div>
            ))
          )}
        </ToolCard>
      </div>
    </div>
  )
}
