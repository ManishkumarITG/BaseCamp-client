import Avatar from './Avatar'

// Overlapping avatars for membership previews. `people` = [{id, name, email}].
export default function AvatarStack({ people = [], max = 4 }) {
  const shown = people.slice(0, max)
  const extra = people.length - shown.length

  if (people.length === 0) {
    return <span className="muted" style={{ fontSize: 'var(--text-xs)' }}>No members</span>
  }

  return (
    <span className="avatar-stack" aria-label={`${people.length} members`}>
      {shown.map((p) => (
        <Avatar key={p.id} id={p.id} name={p.name} email={p.email} size="sm" />
      ))}
      {extra > 0 && <span className="avatar-stack__more">+{extra}</span>}
    </span>
  )
}
