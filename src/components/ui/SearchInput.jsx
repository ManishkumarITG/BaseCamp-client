import { Search, X } from 'lucide-react'

import { cn } from '../../lib/utils'

// Search box with a leading icon and a clear button when non-empty.
export default function SearchInput({ value, onChange, placeholder = 'Search', className, ...props }) {
  return (
    <div className={cn('search', className)}>
      <Search size={16} className="search__icon" aria-hidden="true" />
      <input
        type="search"
        className="field__input search__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        {...props}
      />
      {value && (
        <button
          type="button"
          className="search__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}
