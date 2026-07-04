import { ListTodo, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import EmptyState from '../../../components/ui/EmptyState'
import ErrorState from '../../../components/ui/ErrorState'
import IconButton from '../../../components/ui/IconButton'
import Input from '../../../components/ui/Input'
import Skeleton from '../../../components/ui/Skeleton'
import { cn } from '../../../lib/utils'
import { useTeam } from '../hooks/useTeams'
import { useCreateTodo, useDeleteTodo, useTodos, useUpdateTodo } from '../hooks/useTodos'

export default function TodosPage() {
  const { teamId } = useParams()
  const team = useTeam(teamId)
  const { data: todos, isLoading, isError, error, refetch } = useTodos(teamId)
  const createTodo = useCreateTodo(teamId)
  const updateTodo = useUpdateTodo(teamId)
  const deleteTodo = useDeleteTodo(teamId)
  const [title, setTitle] = useState('')

  const add = (e) => {
    e.preventDefault()
    const value = title.trim()
    if (!value) return
    createTodo.mutate({ title: value }, { onSuccess: () => setTitle('') })
  }

  return (
    <div className="page">
      <div className="page-strip">
        <div className="page-strip__left">
          <strong style={{ color: 'var(--color-text)' }}>{team.data?.name}</strong>
        </div>
      </div>

      <h1 className="page__title">To-dos</h1>
      <p className="page__subtitle">Add tasks, check them off, and see who&apos;s responsible.</p>

      <Card style={{ marginTop: '1.25rem' }}>
        <form className="create-team" onSubmit={add} style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
          <Input
            placeholder="Add a to-do…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="New to-do"
          />
          <Button type="submit" loading={createTodo.isPending} disabled={!title.trim()}>
            Add
          </Button>
        </form>

        {isLoading ? (
          <Skeleton width="100%" height={120} style={{ marginTop: 12 }} />
        ) : isError ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : todos.length === 0 ? (
          <EmptyState
            icon={ListTodo}
            title="No to-dos yet"
            description="Add your first task above to get started."
          />
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className="todo-row">
                <input
                  type="checkbox"
                  className="todo-check"
                  checked={todo.done}
                  onChange={() => updateTodo.mutate({ todoId: todo.id, done: !todo.done })}
                  aria-label={`Mark "${todo.title}" ${todo.done ? 'not done' : 'done'}`}
                />
                <span className={cn('todo-row__title', todo.done && 'todo-row__title--done')}>
                  {todo.title}
                </span>
                {todo.assignee_name && <Badge tone="neutral">{todo.assignee_name}</Badge>}
                <IconButton
                  label="Delete to-do"
                  className="icon-btn"
                  onClick={() => deleteTodo.mutate(todo.id)}
                >
                  <Trash2 size={14} />
                </IconButton>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
