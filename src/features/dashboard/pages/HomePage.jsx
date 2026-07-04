import { Boxes } from 'lucide-react'

import EmptyState from '../../../components/ui/EmptyState'
import ErrorState from '../../../components/ui/ErrorState'
import Skeleton from '../../../components/ui/Skeleton'
import { useAuth } from '../../../hooks/useAuth'
import { greeting, isSuperAdmin, pluralize } from '../../../lib/utils'
import ActivityFeed from '../../activity/components/ActivityFeed'
import { useClassActivity } from '../../activity/hooks/useActivity'
import { useMyClass } from '../../class/hooks/useMyClass'
import ProjectCard from '../../team/components/ProjectCard'
import { useTeams } from '../../team/hooks/useTeams'
import QuickActions from '../components/QuickActions'

// Concentric contour lines anchored at the top-right, behind the greeting —
// the topographic "altitude" signature. Decorative only (aria-hidden).
function HeroContour() {
  const rings = Array.from({ length: 9 })
  return (
    <svg
      className="hero__contour"
      viewBox="0 0 800 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {rings.map((_, i) => (
        <ellipse
          key={i}
          cx="640"
          cy="64"
          rx={56 + i * 58}
          ry={40 + i * 42}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  )
}

function ProjectsGridSkeleton() {
  return (
    <div className="projects-grid">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="project-card">
          <Skeleton width="60%" height={16} />
          <Skeleton width="90%" height={12} style={{ marginTop: 12 }} />
          <Skeleton width="70%" height={12} style={{ marginTop: 6 }} />
        </div>
      ))}
    </div>
  )
}

function Projects() {
  const { data: teams, isLoading, isError, error, refetch } = useTeams()

  if (isLoading) return <ProjectsGridSkeleton />
  if (isError) return <ErrorState error={error} onRetry={refetch} />
  if (teams.length === 0) {
    return (
      <EmptyState
        icon={Boxes}
        title="No projects yet"
        description="Make your first project to start tracking work with your team."
      />
    )
  }
  return (
    <div className="projects-grid">
      {teams.map((team) => (
        <ProjectCard key={team.id} team={team} />
      ))}
    </div>
  )
}

export default function HomePage() {
  const { user } = useAuth()
  const { data: classData } = useMyClass()
  const activity = useClassActivity()
  const { data: teams } = useTeams()
  const klass = classData?.class
  const memberCount = classData?.members?.length ?? 0
  const updateCount = activity.data?.items?.length ?? 0
  const roleLabel = isSuperAdmin(user) ? 'Super Admin' : 'Member'

  return (
    <div className="home">
      <section className="hero">
        <HeroContour />
        <div className="hero__inner">
          <p className="hero__eyebrow">
            {roleLabel} · {klass?.name || 'Basecamp'}
          </p>
          <h1 className="hero__greeting">
            {greeting()}, {user?.name?.split(' ')[0] || user?.name}
          </h1>
          <p className="hero__sub">
            Your team&apos;s work in one place. Drop into a project to reach its Card Table,
            to-dos, and files.
          </p>

          <div className="hero__stats">
            <div className="stat">
              <span className="stat__value">{teams?.length ?? '—'}</span>
              <span className="stat__label">Projects</span>
            </div>
            <div className="stat">
              <span className="stat__value">{memberCount}</span>
              <span className="stat__label">People</span>
            </div>
            <div className="stat">
              <span className="stat__value">{activity.isLoading ? '—' : updateCount}</span>
              <span className="stat__label">Recent updates</span>
            </div>
          </div>

          {isSuperAdmin(user) && <QuickActions klass={klass} />}
        </div>
      </section>

      <div className="home-grid">
        <section className="home-main">
          <div className="home-section__head">
            <h2 className="home-section__title">Projects</h2>
            {teams && <span className="home-section__count">{pluralize(teams.length, 'project')}</span>}
          </div>
          <Projects />
        </section>

        <aside className="home-aside">
          {activity.isLoading ? (
            <Skeleton width="100%" height={120} />
          ) : activity.isError ? (
            <ErrorState error={activity.error} onRetry={activity.refetch} />
          ) : (
            <ActivityFeed title="Recent activity" feed={activity.data} />
          )}
        </aside>
      </div>
    </div>
  )
}
