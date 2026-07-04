import {
  Bell, BellOff, Bookmark, Calendar, Check, ChevronDown, ChevronRight, Home,
  Pause, Play, Plus, RotateCcw, Send, X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import Avatar from '../../../components/ui/Avatar'
import AvatarStack from '../../../components/ui/AvatarStack'
import Button from '../../../components/ui/Button'
import ErrorState from '../../../components/ui/ErrorState'
import Menu, { MenuItem } from '../../../components/ui/Menu'
import RichEditor from '../../../components/ui/RichEditor'
import Skeleton from '../../../components/ui/Skeleton'
import { useAuth } from '../../../hooks/useAuth'
import { useToast } from '../../../hooks/useToast'
import { cn, pluralize } from '../../../lib/utils'
import CommentThread from '../../comment/components/CommentThread'
import {
  useCreateComment, useDeleteComment, useEditComment, useReactComment, useTimeline,
} from '../../comment/hooks/useComments'
import { useMyClass } from '../../class/hooks/useMyClass'
import { BOARD_COLUMNS, columnOf } from '../columns'
import { useCard, useSubscribe, useUpdateCard } from '../hooks/useCard'
import { useTeamSocket } from '../hooks/useTeamSocket'

const newId = () => `st-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
const htmlIsEmpty = (html) => {
  const el = document.createElement('div')
  el.innerHTML = html || ''
  return !el.querySelector('img, li') && el.textContent.trim().length === 0
}
// Pull @mention user ids out of the composer HTML (chips carry data-id).
const extractMentionIds = (html) => {
  const el = document.createElement('div')
  el.innerHTML = html || ''
  const ids = [...el.querySelectorAll('.mention[data-id]')].map((n) => n.getAttribute('data-id'))
  return [...new Set(ids)]
}

function StageSelect({ value, onChange }) {
  const col = columnOf(value)
  return (
    <Menu
      align="left"
      trigger={
        <button type="button" className="cd-stage-select">
          <span className="cd-dot" style={{ background: col.color }} />
          {col.label}
          <ChevronDown size={15} />
        </button>
      }
    >
      {BOARD_COLUMNS.map((o) => (
        <MenuItem key={o.key} onClick={() => onChange(o.key)}>
          <span className="cd-dot" style={{ background: o.color }} />
          {o.label}
          {o.key === value && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--color-primary)' }} />}
        </MenuItem>
      ))}
    </Menu>
  )
}

function Timer() {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!running) return undefined
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [running])
  const clock = useMemo(() => {
    const h = Math.floor(seconds / 3600)
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')
    const s = String(seconds % 60).padStart(2, '0')
    return `${h}:${m}:${s}`
  }, [seconds])
  return (
    <div className="cd-timer-wrap">
      <button className={cn('cd-timer', running && 'live')} onClick={() => setRunning((r) => !r)}>
        {running ? <Pause size={14} /> : <Play size={14} />}
        <span>{clock}</span>
        <em>hr</em>
      </button>
      {seconds > 0 && !running && (
        <button className="icon-btn" aria-label="Reset timer" onClick={() => setSeconds(0)}>
          <RotateCcw size={14} />
        </button>
      )}
    </div>
  )
}

export default function CardDetailPage() {
  const { teamId, cardId } = useParams()
  const { user } = useAuth()
  const toast = useToast()
  useTeamSocket(teamId)

  const { data: card, isLoading, isError, error, refetch } = useCard(cardId)
  const { data: classData } = useMyClass()
  const timeline = useTimeline(cardId)
  const updateCard = useUpdateCard(cardId)
  const subscribe = useSubscribe(cardId)
  const createComment = useCreateComment(cardId, teamId)
  const editComment = useEditComment(cardId, teamId)
  const deleteComment = useDeleteComment(cardId, teamId)
  const reactComment = useReactComment(cardId, teamId)

  const members = useMemo(() => classData?.members ?? [], [classData])
  const memberById = useMemo(() => Object.fromEntries(members.map((m) => [m.id, m])), [members])

  // Editable draft of the detail panel; (re)initialized when the card id changes.
  const [draft, setDraft] = useState(null)
  const loadedId = useRef(null)
  useEffect(() => {
    if (card && loadedId.current !== card.id) {
      setDraft(card)
      loadedId.current = card.id
    }
  }, [card])

  const [bookmarked, setBookmarked] = useState(false)
  const [composerHtml, setComposerHtml] = useState('')
  const [composerKey, setComposerKey] = useState(0)

  if (isLoading || !draft) {
    return (
      <div className="cd">
        <Skeleton width="40%" height={36} />
        <Skeleton width="100%" height={260} style={{ marginTop: 20 }} />
      </div>
    )
  }
  if (isError) return <ErrorState error={error} onRetry={refetch} />

  const stageCol = columnOf(draft.column)
  const patch = (p) => setDraft((d) => ({ ...d, ...p }))
  const toggleAssignee = (id) =>
    patch({
      assignee_ids: draft.assignee_ids.includes(id)
        ? draft.assignee_ids.filter((x) => x !== id)
        : [...draft.assignee_ids, id],
    })
  const doneCount = draft.subtasks.filter((t) => t.done).length
  const subscriberIds = card.subscriber_ids || []
  const subscribers = subscriberIds.map((id) => memberById[id]).filter(Boolean)
  const notifyMe = subscriberIds.includes(user?.id)

  const save = () => {
    updateCard.mutate(
      {
        title: draft.title,
        column: draft.column,
        notes_html: draft.notes_html,
        assignee_ids: draft.assignee_ids,
        due_type: draft.due_type,
        due_date: draft.due_date,
        subtasks: draft.subtasks,
      },
      { onSuccess: () => toast.success('Saved') },
    )
  }
  const post = () => {
    if (htmlIsEmpty(composerHtml)) return
    createComment.mutate(
      { bodyHtml: composerHtml, mentionIds: extractMentionIds(composerHtml) },
      {
        onSuccess: () => {
          setComposerHtml('')
          setComposerKey((k) => k + 1)
        },
      },
    )
  }

  const items = timeline.data?.items ?? []

  return (
    <div className="cd" style={{ '--stage': stageCol.color }}>
      {/* breadcrumb + actions */}
      <div className="cd-top">
        <div className="cd-crumbs">
          <Link to="/dashboard" className="cd-crumb-home" aria-label="Home"><Home size={15} /></Link>
          <Link to={`/teams/${teamId}`} className="cd-crumb">{classData?.class?.name || 'Team'}</Link>
          <ChevronRight size={13} className="cd-crumb-sep" />
          <Link to={`/teams/${teamId}/card-table`} className="cd-crumb">Card Table</Link>
          <ChevronRight size={13} className="cd-crumb-sep" />
          <span className="cd-crumb on" style={{ color: stageCol.color }}>{stageCol.label}</span>
        </div>
        <div className="cd-top-actions">
          <Timer />
          <button
            className={cn('icon-btn', bookmarked && 'marked')}
            aria-label="Bookmark"
            onClick={() => setBookmarked((b) => !b)}
          >
            <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* title */}
      <input
        className="cd-title"
        value={draft.title}
        onChange={(e) => patch({ title: e.target.value })}
        placeholder="Card title"
        aria-label="Card title"
      />

      {/* detail panel */}
      <div className="cd-panel">
        <span className="cd-spine" style={{ background: stageCol.color }} />

        <div className="cd-field">
          <label>Column</label>
          <div><StageSelect value={draft.column} onChange={(c) => patch({ column: c })} /></div>
        </div>

        <div className="cd-field">
          <label>Assigned to</label>
          <div className="cd-chips">
            {draft.assignee_ids.map((id) => {
              const m = memberById[id]
              return (
                <span key={id} className="cd-chip">
                  <Avatar id={id} name={m?.name} email={m?.email} size="sm" />
                  {m?.name || 'Member'}
                  <button className="cd-chip-x" onClick={() => toggleAssignee(id)} aria-label="Remove">
                    <X size={12} />
                  </button>
                </span>
              )
            })}
            <Menu
              align="left"
              trigger={<button type="button" className="cd-add-chip"><Plus size={13} /> Add</button>}
            >
              {members.map((m) => {
                const on = draft.assignee_ids.includes(m.id)
                return (
                  <MenuItem key={m.id} onClick={() => toggleAssignee(m.id)}>
                    <Avatar id={m.id} name={m.name} email={m.email} size="sm" />
                    {m.name}
                    {on && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--color-primary)' }} />}
                  </MenuItem>
                )
              })}
            </Menu>
          </div>
        </div>

        <div className="cd-field">
          <label>Due on</label>
          <div className="cd-due">
            <label className="cd-radio">
              <input type="radio" name="due" checked={draft.due_type === 'none'} onChange={() => patch({ due_type: 'none', due_date: null })} />
              No due date
            </label>
            <label className="cd-radio">
              <input type="radio" name="due" checked={draft.due_type === 'date'} onChange={() => patch({ due_type: 'date' })} />
              A specific day
            </label>
            {draft.due_type === 'date' && (
              <span className="cd-date-pick">
                <Calendar size={14} />
                <input type="date" value={draft.due_date || ''} onChange={(e) => patch({ due_date: e.target.value })} />
              </span>
            )}
          </div>
        </div>

        <div className="cd-field top">
          <label>Notes</label>
          <div>
            <RichEditor
              key={`notes-${draft.id}`}
              html={draft.notes_html}
              onChange={(h) => patch({ notes_html: h })}
              placeholder="Describe this card…"
            />
          </div>
        </div>

        <div className="cd-field top">
          <label>Subtasks {draft.subtasks.length > 0 && <em>{doneCount}/{draft.subtasks.length}</em>}</label>
          <div>
            {draft.subtasks.length > 0 && (
              <div className="cd-progress">
                <span style={{ width: `${(doneCount / draft.subtasks.length) * 100}%` }} />
              </div>
            )}
            <ul className="cd-subtasks">
              {draft.subtasks.map((t) => (
                <li key={t.id} className={t.done ? 'done' : ''}>
                  <button
                    className={cn('cd-check', t.done && 'on')}
                    onClick={() => patch({ subtasks: draft.subtasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)) })}
                    aria-label="Toggle subtask"
                  >
                    {t.done && <Check size={13} strokeWidth={3} />}
                  </button>
                  <span className="cd-st-text">{t.text}</span>
                  <button className="cd-st-x" onClick={() => patch({ subtasks: draft.subtasks.filter((x) => x.id !== t.id) })} aria-label="Delete subtask">
                    <X size={13} />
                  </button>
                </li>
              ))}
            </ul>
            <SubtaskAdder onAdd={(text) => patch({ subtasks: [...draft.subtasks, { id: newId(), text, done: false }] })} />
          </div>
        </div>

        <div className="cd-field">
          <label />
          <div className="cd-save-row">
            <Button onClick={save} loading={updateCard.isPending}>Save changes</Button>
            <Button variant="ghost" onClick={() => { setDraft(card); }}>Never mind</Button>
          </div>
        </div>
      </div>

      {/* timeline */}
      <section className="cd-timeline">
        {timeline.isLoading ? (
          <Skeleton width="100%" height={120} />
        ) : (
          <CommentThread
            items={items}
            myId={user?.id}
            onReact={(commentId, emoji) => reactComment.mutate({ commentId, emoji })}
            onDelete={(commentId) => deleteComment.mutate(commentId)}
            onEdit={(commentId, bodyHtml) => editComment.mutate({ commentId, bodyHtml })}
          />
        )}

        {/* composer */}
        <div className="cd-row cd-composer">
          <div className="cd-rail"><Avatar id={user?.id} name={user?.name} email={user?.email} size="md" /></div>
          <div className="cd-cbody">
            <RichEditor
              key={`composer-${composerKey}`}
              html=""
              onChange={setComposerHtml}
              placeholder="Add your comment… use @ to notify someone"
              mentionMembers={members}
            />
            <div className="cd-composer-actions">
              <Button onClick={post} loading={createComment.isPending}>
                <Send size={14} /> Add comment
              </Button>
            </div>
          </div>
        </div>

        {/* notifications */}
        <div className="cd-notify">
          <span className="muted">
            {pluralize(subscribers.length, 'person', 'people')} will be emailed when someone
            comments or makes a change.
          </span>
          <div className="cd-notify-people">
            <AvatarStack people={subscribers} max={8} />
            <button
              className="linklike"
              onClick={() => subscribe.mutate(!notifyMe)}
              disabled={subscribe.isPending}
            >
              {notifyMe ? (
                <><BellOff size={13} /> Don&apos;t notify me</>
              ) : (
                <><Bell size={13} /> Notify me</>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

function SubtaskAdder({ onAdd }) {
  const [v, setV] = useState('')
  const submit = () => {
    if (v.trim()) {
      onAdd(v.trim())
      setV('')
    }
  }
  return (
    <div className="cd-st-add">
      <Plus size={14} />
      <input
        value={v}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="Add a subtask…"
        aria-label="Add a subtask"
      />
      {v.trim() && <Button size="sm" onClick={submit}>Add</Button>}
    </div>
  )
}
