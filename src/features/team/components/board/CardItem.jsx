import { MessageSquare, MoveHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'

import Avatar from '../../../../components/ui/Avatar'
import Menu, { MenuItem, MenuLabel } from '../../../../components/ui/Menu'
import { formatDate } from '../../../../lib/utils'

// A single card on the board. The move menu lets the card change columns
// (keyboard-accessible alternative to drag-and-drop).
export default function CardItem({ card, columns, onMove }) {
  return (
    <article className="card-item">
      <Avatar
        className="card-item__avatar"
        size="sm"
        name={card.creator_name}
        id={card.created_by}
      />
      <Link to={`/teams/${card.team_id}/cards/${card.id}`} className="card-item__title">
        {card.title}
      </Link>
      <div className="card-item__meta">
        <span>
          By {card.creator_name} on {formatDate(card.created_at)}
        </span>
        {card.comment_count > 0 && (
          <span className="card-item__comments">
            <MessageSquare size={12} aria-hidden="true" />
            {card.comment_count}
          </span>
        )}
      </div>

      <div className="card-item__move">
        <Menu
          align="right"
          trigger={
            <button type="button" className="icon-btn" aria-label={`Move "${card.title}"`}>
              <MoveHorizontal size={14} />
            </button>
          }
        >
          <MenuLabel>Move to</MenuLabel>
          {columns
            .filter((col) => col.key !== card.column)
            .map((col) => (
              <MenuItem key={col.key} onClick={() => onMove(card.id, col.key)}>
                {col.label}
              </MenuItem>
            ))}
        </Menu>
      </div>
    </article>
  )
}
