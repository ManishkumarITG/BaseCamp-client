import { Star } from 'lucide-react'

import { cn } from '../../../lib/utils'
import { useStarTeam } from '../hooks/useTeams'

// Toggle a team as a favorite (optimistic). Stops click from bubbling to a card link.
export default function StarButton({ team, size = 18 }) {
  const starTeam = useStarTeam()

  const handleClick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    starTeam.mutate({ teamId: team.id, starred: !team.starred })
  }

  return (
    <button
      type="button"
      className={cn('star-btn', team.starred && 'star-btn--on')}
      onClick={handleClick}
      aria-pressed={team.starred}
      aria-label={team.starred ? 'Unstar this project' : 'Star this project'}
    >
      <Star size={size} fill={team.starred ? 'currentColor' : 'none'} />
    </button>
  )
}
