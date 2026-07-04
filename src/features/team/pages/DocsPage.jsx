import { FileText, Paperclip, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import EmptyState from '../../../components/ui/EmptyState'
import ErrorState from '../../../components/ui/ErrorState'
import IconButton from '../../../components/ui/IconButton'
import Input from '../../../components/ui/Input'
import Skeleton from '../../../components/ui/Skeleton'
import { useTeam } from '../hooks/useTeams'
import { useCreateDoc, useDeleteDoc, useDocs } from '../hooks/useDocs'

export default function DocsPage() {
  const { teamId } = useParams()
  const team = useTeam(teamId)
  const { data: docs, isLoading, isError, error, refetch } = useDocs(teamId)
  const createDoc = useCreateDoc(teamId)
  const deleteDoc = useDeleteDoc(teamId)
  const [form, setForm] = useState({ title: '', kind: 'doc', url: '' })

  const add = (e) => {
    e.preventDefault()
    const title = form.title.trim()
    if (!title) return
    createDoc.mutate(
      { title, kind: form.kind, url: form.url.trim() || null },
      { onSuccess: () => setForm({ title: '', kind: 'doc', url: '' }) },
    )
  }

  return (
    <div className="page">
      <div className="page-strip">
        <div className="page-strip__left">
          <strong style={{ color: 'var(--color-text)' }}>{team.data?.name}</strong>
        </div>
      </div>

      <h1 className="page__title">Docs &amp; Files</h1>
      <p className="page__subtitle">Documents and files your team can open.</p>

      <Card style={{ marginTop: '1.25rem' }}>
        <form className="create-team" onSubmit={add} style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
          <Input
            placeholder="Document or file name…"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            aria-label="Document name"
          />
          <select
            className="field__input"
            style={{ maxWidth: 110 }}
            value={form.kind}
            onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value }))}
            aria-label="Type"
          >
            <option value="doc">Doc</option>
            <option value="file">File</option>
          </select>
          <Button type="submit" loading={createDoc.isPending} disabled={!form.title.trim()}>
            Add
          </Button>
        </form>

        {isLoading ? (
          <Skeleton width="100%" height={120} style={{ marginTop: 12 }} />
        ) : isError ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : docs.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No documents yet"
            description="Add a document or file above to share it with the team."
          />
        ) : (
          <ul className="todo-list">
            {docs.map((doc) => {
              const Icon = doc.kind === 'file' ? Paperclip : FileText
              return (
                <li key={doc.id} className="doc-row">
                  <Icon size={16} className="doc-row__icon" aria-hidden="true" />
                  {doc.url ? (
                    <a className="doc-row__title" href={doc.url} target="_blank" rel="noreferrer">
                      {doc.title}
                    </a>
                  ) : (
                    <span className="doc-row__title">{doc.title}</span>
                  )}
                  <IconButton
                    label="Delete document"
                    className="icon-btn"
                    onClick={() => deleteDoc.mutate(doc.id)}
                  >
                    <Trash2 size={14} />
                  </IconButton>
                </li>
              )
            })}
          </ul>
        )}
      </Card>
    </div>
  )
}
