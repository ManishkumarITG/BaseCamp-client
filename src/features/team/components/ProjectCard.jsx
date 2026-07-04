import { Link } from 'react-router-dom'

import { pluralize } from '../../../lib/utils'
import StarButton from './StarButton'

// A project/team tile on the Home grid.
export default function ProjectCard({ team }) {
  const memberCount = (team.admin_ids?.length ?? 0) + (team.member_ids?.length ?? 0)

  return (
    <Link to={`/teams/${team.id}`} className="project-card">
      <h3 className="project-card__name">{team.name}</h3>
      {team.description && <p className="project-card__desc">{team.description}</p>}
      <span className="project-card__meta">{pluralize(memberCount, 'member')}</span>
      <StarButton team={team} />
    </Link>
  )
}
