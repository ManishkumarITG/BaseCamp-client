import { Bookmark, Plus } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import ErrorState from '../../../components/ui/ErrorState'
import SearchInput from '../../../components/ui/SearchInput'
import Skeleton from '../../../components/ui/Skeleton'
import AddCardForm from '../components/board/AddCardForm'
import CardItem from '../components/board/CardItem'
import { useBoard, useMoveCard } from '../hooks/useBoard'
import { useTeam } from '../hooks/useTeams'
import { useTeamSocket } from '../hooks/useTeamSocket'

export default function CardTablePage() {
  const { teamId } = useParams()
  useTeamSocket(teamId)
  const team = useTeam(teamId)
  const { data, isLoading, isError, error, refetch } = useBoard(teamId)
  const moveCard = useMoveCard(teamId)
  const [filter, setFilter] = useState('')
  const [addingTo, setAddingTo] = useState(null)

  if (isLoading) {
    return (
      <div>
        <Skeleton width="20%" height={36} />
        <Skeleton width="100%" height={260} style={{ marginTop: 24 }} />
      </div>
    )
  }
  if (isError) return <ErrorState error={error} onRetry={refetch} />

  const { columns, cards } = data
  const query = filter.trim().toLowerCase()
  const cardsIn = (key) =>
    cards.filter((c) => c.column === key && (!query || c.title.toLowerCase().includes(query)))

  return (
    <div>
      <div className="page-strip">
        <div className="page-strip__left">
          <strong style={{ color: 'var(--color-text)' }}>{team.data?.name}</strong>
        </div>
        <div className="page-strip__right">
          <span className="page-strip__chip">
            <Bookmark size={14} aria-hidden="true" /> Bookmark
          </span>
        </div>
      </div>

      <h1 className="page__title">Card Table</h1>

      <div className="board-toolbar">
        <Button onClick={() => setAddingTo('triage')}>
          <Plus size={15} aria-hidden="true" /> Add a card
        </Button>
        <SearchInput
          className="board-filter"
          value={filter}
          onChange={setFilter}
          placeholder="Filter…"
        />
      </div>

      <div className="board">
        {columns.map((col) => {
          const colCards = cardsIn(col.key)
          return (
            <section
              key={col.key}
              className="board__col"
              style={{ '--col-accent': `var(--color-col-${col.accent})` }}
            >
              <div className="col__head">
                <span className="col__name">{col.label}</span>
                <span className="col__count">({colCards.length})</span>
              </div>

              <div className="board__cards">
                {colCards.map((card) => (
                  <CardItem
                    key={card.id}
                    card={card}
                    columns={columns}
                    onMove={(cardId, column) => moveCard.mutate({ cardId, column })}
                  />
                ))}
              </div>

              {addingTo === col.key ? (
                <AddCardForm teamId={teamId} column={col.key} onDone={() => setAddingTo(null)} />
              ) : (
                <button type="button" className="col-add" onClick={() => setAddingTo(col.key)}>
                  <Plus size={14} aria-hidden="true" /> Add a card
                </button>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
