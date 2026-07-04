import { MoreHorizontal, Pencil, Smile, Trash2 } from 'lucide-react'
import { useState } from 'react'

import Avatar from '../../../components/ui/Avatar'
import Button from '../../../components/ui/Button'
import Menu, { MenuItem } from '../../../components/ui/Menu'
import RichEditor from '../../../components/ui/RichEditor'
import { cn, timeAgo } from '../../../lib/utils'
import { columnOf } from '../../team/columns'

const EMOJIS = ['👍', '🎉', '🙌', '✅', '❤️', '👀', '🚀']

function Reactions({ reactions, myId, onToggle }) {
  const entries = Object.entries(reactions || {}).filter(([, ids]) => ids.length)
  return (
    <div className="cd-reactions">
      {entries.map(([emoji, ids]) => (
        <button
          key={emoji}
          type="button"
          className={cn('cd-react-pill', ids.includes(myId) && 'mine')}
          onClick={() => onToggle(emoji)}
          title={`${ids.length} reacted`}
        >
          <span>{emoji}</span>
          <b>{ids.length}</b>
        </button>
      ))}
      <Menu
        align="left"
        trigger={
          <button type="button" className="cd-react-add" aria-label="Add reaction">
            <Smile size={15} />
          </button>
        }
      >
        <div className="cd-emoji-row">
          {EMOJIS.map((e) => (
            <button key={e} type="button" className="cd-emoji" onClick={() => onToggle(e)}>
              {e}
            </button>
          ))}
        </div>
      </Menu>
    </div>
  )
}

function CommentItem({ comment, myId, onReact, onDelete, onEdit }) {
  const mine = comment.author_id === myId
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(comment.body_html)

  return (
    <div className="cd-row">
      <div className="cd-rail">
        <Avatar id={comment.author_id} name={comment.author_name} size="md" />
      </div>
      <div className="cd-cbody">
        <div className="cd-meta">
          <span className="cd-name">{comment.author_name}</span>
          <span className="dot">·</span>
          <span className="cd-date">
            {comment.edited ? `Edited ${timeAgo(comment.created_at)}` : timeAgo(comment.created_at)}
          </span>
          {mine && !editing && (
            <Menu
              align="right"
              trigger={
                <button type="button" className="cd-menu-btn" aria-label="Comment actions">
                  <MoreHorizontal size={16} />
                </button>
              }
            >
              <MenuItem icon={Pencil} onClick={() => setEditing(true)}>
                Edit
              </MenuItem>
              <MenuItem icon={Trash2} danger onClick={() => onDelete(comment.id)}>
                Delete
              </MenuItem>
            </Menu>
          )}
        </div>

        {editing ? (
          <div className="cd-edit">
            <RichEditor html={comment.body_html} onChange={setDraft} compact autoFocus placeholder="Edit comment…" />
            <div className="cd-edit-actions">
              <Button size="sm" onClick={() => { onEdit(comment.id, draft); setEditing(false) }}>
                Save changes
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="prose" dangerouslySetInnerHTML={{ __html: comment.body_html }} />
        )}

        {!editing && (
          <Reactions reactions={comment.reactions} myId={myId} onToggle={(e) => onReact(comment.id, e)} />
        )}
      </div>
    </div>
  )
}

function EventItem({ event }) {
  const col = columnOf(event.to_column)
  return (
    <div className="cd-event">
      <div className="cd-rail cd-event-rail">
        <span className="cd-event-node" style={{ background: col.color, boxShadow: `0 0 0 4px ${col.color}22` }} />
      </div>
      <div className="cd-event-text">
        <b>{event.actor_name}</b> moved this card to{' '}
        <span style={{ color: col.color, fontWeight: 600 }}>{col.label}</span>
        <span className="dot"> · </span>
        <span className="cd-date">{timeAgo(event.created_at)}</span>
      </div>
    </div>
  )
}

export default function CommentThread({ items, myId, onReact, onDelete, onEdit }) {
  return (
    <div className="cd-thread">
      {items.map((it) =>
        it.kind === 'event' ? (
          <EventItem key={it.event.id} event={it.event} />
        ) : (
          <CommentItem
            key={it.comment.id}
            comment={it.comment}
            myId={myId}
            onReact={onReact}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ),
      )}
    </div>
  )
}
