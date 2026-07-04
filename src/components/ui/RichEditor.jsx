import { Bold, Heading, Italic, Link as LinkIcon, List, ListOrdered, Quote, Strikethrough } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '../../lib/utils'
import Avatar from './Avatar'

const NBSP = String.fromCharCode(160)

function isEmptyNode(el) {
  if (!el) return true
  if (el.querySelector('img, li')) return false
  return el.textContent.split(NBSP).join(' ').trim().length === 0
}

const EMPTY_MENTION = { open: false, query: '', index: 0, results: [] }

// contentEditable rich-text editor. Emits HTML via onChange. Pass `mentionMembers`
// to enable @-mention autocomplete (used in the comment composer). The server
// sanitizes all HTML before storing/rendering.
export default function RichEditor({
  html = '',
  onChange,
  placeholder,
  compact = false,
  autoFocus = false,
  mentionMembers = [],
}) {
  const ref = useRef(null)
  const anchorRef = useRef(null) // { node, at } where the "@" starts
  const [empty, setEmpty] = useState(!html)
  const [mention, setMention] = useState(EMPTY_MENTION)

  useEffect(() => {
    if (!ref.current) return
    ref.current.innerHTML = html || ''
    setEmpty(isEmptyNode(ref.current))
    if (autoFocus) ref.current.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const sync = () => {
    if (!ref.current) return
    setEmpty(isEmptyNode(ref.current))
    onChange?.(ref.current.innerHTML)
  }
  const exec = (cmd, val = null) => {
    ref.current?.focus()
    document.execCommand(cmd, false, val)
    sync()
  }
  const addLink = () => {
    const url = window.prompt('Link to…', 'https://')
    if (url) exec('createLink', url)
  }

  const closeMention = () => {
    anchorRef.current = null
    setMention((m) => (m.open ? EMPTY_MENTION : m))
  }

  const detectMention = () => {
    if (!mentionMembers.length) return
    const sel = window.getSelection()
    if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) return closeMention()
    const node = sel.focusNode
    if (!node || node.nodeType !== 3 || !ref.current.contains(node)) return closeMention()
    const before = node.textContent.slice(0, sel.focusOffset)
    const at = before.lastIndexOf('@')
    if (at === -1 || (at > 0 && !/\s/.test(before[at - 1]))) return closeMention()
    const query = before.slice(at + 1)
    if (/\s/.test(query)) return closeMention()
    const results = mentionMembers
      .filter((m) => m.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 6)
    if (!results.length) return closeMention()
    anchorRef.current = { node, at }
    return setMention({ open: true, query, index: 0, results })
  }

  const insertMention = (member) => {
    const anchor = anchorRef.current
    const sel = window.getSelection()
    if (!anchor || !sel || sel.rangeCount === 0) return closeMention()
    const range = document.createRange()
    range.setStart(anchor.node, anchor.at)
    range.setEnd(sel.focusNode, sel.focusOffset)
    range.deleteContents()

    const chip = document.createElement('span')
    chip.className = 'mention'
    chip.setAttribute('data-id', member.id)
    chip.setAttribute('contenteditable', 'false')
    chip.textContent = `@${member.name.split(' ')[0]}`
    const space = document.createTextNode(NBSP)
    const frag = document.createDocumentFragment()
    frag.appendChild(chip)
    frag.appendChild(space)
    range.insertNode(frag)

    const after = document.createRange()
    after.setStartAfter(space)
    after.collapse(true)
    sel.removeAllRanges()
    sel.addRange(after)
    closeMention()
    sync()
    return undefined
  }

  const onKeyDown = (e) => {
    if (!mention.open) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setMention((m) => ({ ...m, index: (m.index + 1) % m.results.length }))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setMention((m) => ({ ...m, index: (m.index - 1 + m.results.length) % m.results.length }))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      insertMention(mention.results[mention.index])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      closeMention()
    }
  }

  const Btn = ({ icon: Icon, label, onMouseDown }) => (
    <button
      type="button"
      className="cd-tb-btn"
      title={label}
      aria-label={label}
      onMouseDown={(e) => {
        e.preventDefault()
        onMouseDown()
      }}
    >
      <Icon size={15} />
    </button>
  )

  return (
    <div className={cn('cd-editor', compact && 'cd-editor--compact')}>
      <div className="cd-toolbar">
        <Btn icon={Bold} label="Bold" onMouseDown={() => exec('bold')} />
        <Btn icon={Italic} label="Italic" onMouseDown={() => exec('italic')} />
        <Btn icon={Strikethrough} label="Strikethrough" onMouseDown={() => exec('strikeThrough')} />
        {!compact && <Btn icon={Heading} label="Heading" onMouseDown={() => exec('formatBlock', 'h3')} />}
        <Btn icon={LinkIcon} label="Add link" onMouseDown={addLink} />
        <span className="cd-tb-sep" />
        <Btn icon={List} label="Bulleted list" onMouseDown={() => exec('insertUnorderedList')} />
        <Btn icon={ListOrdered} label="Numbered list" onMouseDown={() => exec('insertOrderedList')} />
        {!compact && <Btn icon={Quote} label="Quote" onMouseDown={() => exec('formatBlock', 'blockquote')} />}
      </div>
      <div
        ref={ref}
        className="prose cd-editable"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label={placeholder}
        data-empty={empty ? 'true' : 'false'}
        data-ph={placeholder}
        onInput={() => {
          sync()
          detectMention()
        }}
        onKeyDown={onKeyDown}
        onBlur={() => {
          sync()
          closeMention()
        }}
      />
      {mention.open && (
        <div className="cd-mention-pop" role="listbox">
          {mention.results.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="option"
              aria-selected={i === mention.index}
              className={cn('cd-mention-item', i === mention.index && 'active')}
              onMouseDown={(e) => {
                e.preventDefault()
                insertMention(m)
              }}
            >
              <Avatar id={m.id} name={m.name} email={m.email} size="sm" />
              {m.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
