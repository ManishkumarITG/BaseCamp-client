// Small shared helpers used across features.

// Join class names, dropping falsy values.
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

// Pull a human-readable message out of an axios error (FastAPI returns `detail`).
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.detail ?? error?.message ?? fallback
}

// Where to send a user right after auth: onboarding if they have no class yet.
export function landingPath(user) {
  return user?.class_id ? '/dashboard' : '/onboarding'
}

// Format an ISO timestamp as a short, readable date (e.g. "Jun 20, 2026").
export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

// "1 member" / "3 members" — count + correctly pluralized noun.
export function pluralize(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`
}

// True if the user is the class Super Admin.
export function isSuperAdmin(user) {
  return user?.class_role === 'super_admin'
}

// Friendly relative time for activity feeds ("38m ago", "12:10pm", "Jun 19").
export function timeAgo(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const diffMs = Date.now() - date.getTime()
  const minutes = Math.floor(diffMs / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const sameDay = date.toDateString() === new Date().toDateString()
  if (sameDay) {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  }
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

// Time-of-day greeting word.
export function greeting(date = new Date()) {
  const h = date.getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}
