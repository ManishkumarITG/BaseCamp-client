// Board columns mirror the backend (app/core/board.py). Colors match the
// --color-col-* tokens so stage accents are consistent app-wide.
export const BOARD_COLUMNS = [
  { key: 'triage', label: 'Triage', color: '#8a93a3' },
  { key: 'figuring_it_out', label: 'Figuring it out', color: '#9b8cff' },
  { key: 'in_progress', label: 'In progress', color: '#e6a96b' },
  { key: 'qa', label: 'QA', color: '#e87f9b' },
  { key: 'delivered', label: 'Delivered to Manager', color: '#7c9cff' },
  { key: 'done', label: 'Done', color: '#5fd08a' },
  { key: 'not_now', label: 'Not now', color: '#717a88' },
]

export function columnOf(key) {
  return BOARD_COLUMNS.find((c) => c.key === key) || BOARD_COLUMNS[0]
}
