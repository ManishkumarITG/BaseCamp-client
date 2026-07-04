// Deterministic avatar helpers: initials + a stable color from a name/email.

// A small, accessible palette of avatar background hues (OKLCH, mid-chroma so
// white initials stay AA-legible on every one).
const AVATAR_COLORS = [
  'oklch(0.62 0.16 12)', // rose
  'oklch(0.62 0.15 35)', // orange
  'oklch(0.6 0.13 95)', // amber-olive
  'oklch(0.58 0.14 150)', // green
  'oklch(0.58 0.12 195)', // teal
  'oklch(0.58 0.15 240)', // blue
  'oklch(0.55 0.18 280)', // indigo
  'oklch(0.56 0.18 320)', // violet
]

// Up to two initials from a name (falls back to the email's first letters).
export function getInitials(name, email) {
  const source = (name || email || '?').trim()
  const parts = source.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return source.slice(0, 2).toUpperCase()
}

// Stable color pick from an id/email so the same person is always the same color.
export function getAvatarColor(seed = '') {
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]
}
