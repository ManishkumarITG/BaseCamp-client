import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import Modal from '../../../components/ui/Modal'
import { useCreateTeam } from '../hooks/useTeams'

// Create a new project/team. Navigates into it on success.
export default function CreateProjectModal({ open, onClose }) {
  const [form, setForm] = useState({ name: '', description: '' })
  const createTeam = useCreateTeam()
  const navigate = useNavigate()

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    createTeam.mutate(
      { name: form.name.trim(), description: form.description.trim() },
      {
        onSuccess: (team) => {
          setForm({ name: '', description: '' })
          onClose()
          navigate(`/teams/${team.id}`)
        },
      },
    )
  }

  return (
    <Modal open={open} onClose={onClose} title="Make a new project">
      <form className="auth__form" onSubmit={submit}>
        <Input
          label="Project name"
          name="name"
          placeholder="e.g. Team SEO-Dev"
          required
          value={form.name}
          onChange={change}
        />
        <Input
          label="Description"
          name="description"
          placeholder="What is this project about?"
          value={form.description}
          onChange={change}
        />
        <div className="modal__footer">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={createTeam.isPending} disabled={!form.name.trim()}>
            Create project
          </Button>
        </div>
      </form>
    </Modal>
  )
}
