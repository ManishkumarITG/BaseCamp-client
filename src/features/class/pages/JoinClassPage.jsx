import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { getErrorMessage } from '../../../lib/utils'
import AuthCard from '../../auth/components/AuthCard'
import { useJoinClass } from '../hooks/useJoinClass'

// Join an existing class by Class ID + invitation code.
export default function JoinClassPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ class_id: '', invitation_code: '' })
  const joinClass = useJoinClass()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    joinClass.mutate({
      class_id: form.class_id.trim(),
      invitation_code: form.invitation_code.trim(),
    })
  }

  return (
    <AuthCard
      title="Join a class"
      subtitle="Enter the Class ID and invitation code you were given."
      footer={
        <button type="button" className="linklike" onClick={() => navigate('/onboarding')}>
          ← Back to options
        </button>
      }
    >
      <form className="auth__form" onSubmit={handleSubmit}>
        <Input
          id="class_id"
          name="class_id"
          label="Class ID"
          placeholder="e.g. ABCD2345"
          required
          value={form.class_id}
          onChange={handleChange}
        />
        <Input
          id="invitation_code"
          name="invitation_code"
          label="Invitation code"
          placeholder="e.g. WXYZ6789"
          required
          value={form.invitation_code}
          onChange={handleChange}
        />

        {joinClass.isError && <p className="auth__error">{getErrorMessage(joinClass.error)}</p>}

        <Button
          type="submit"
          disabled={joinClass.isPending || !form.class_id.trim() || !form.invitation_code.trim()}
        >
          {joinClass.isPending ? 'Joining…' : 'Join class'}
        </Button>
      </form>
    </AuthCard>
  )
}
