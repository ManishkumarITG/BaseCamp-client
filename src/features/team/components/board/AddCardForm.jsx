import { useState } from 'react'

import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'
import { useCreateCard } from '../../hooks/useBoard'

// Inline "add a card" form for a given column.
export default function AddCardForm({ teamId, column, onDone }) {
  const [title, setTitle] = useState('')
  const createCard = useCreateCard(teamId)

  const submit = (e) => {
    e.preventDefault()
    const value = title.trim()
    if (!value) return
    createCard.mutate({ title: value, column }, { onSuccess: () => onDone?.() })
  }

  return (
    <form className="add-card-form" onSubmit={submit}>
      <Input
        autoFocus
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Card title"
      />
      <div className="add-card-form__actions">
        <Button type="submit" size="sm" loading={createCard.isPending} disabled={!title.trim()}>
          Add card
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
