import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { useAuth } from '../../../hooks/useAuth'
import { getErrorMessage } from '../../../lib/utils'
import { useMakeClass } from '../hooks/useMakeClass'

// Shown right after login when the user does not belong to any class yet:
// two options — Make Class or Join Class.
export default function OnboardingPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [className, setClassName] = useState('')
  const makeClass = useMakeClass()

  const handleMake = (event) => {
    event.preventDefault()
    makeClass.mutate({ name: className.trim() })
  }

  return (
    <div className="onboarding">
      <header className="onboarding__header">
        <div className="onboarding__brand">Basecamp</div>
        <h1 className="onboarding__title">Welcome{user?.name ? `, ${user.name}` : ''}</h1>
        <p className="onboarding__subtitle">
          You&apos;re not part of a class yet. Make a new one or join an existing class to get
          started.
        </p>
      </header>

      <div className="onboarding__options">
        <section className="onboarding__card">
          <h2 className="onboarding__card-title">Make a class</h2>
          <p className="onboarding__card-text">
            Create a new class and become its Super Admin. You&apos;ll get a Class ID and an
            invitation code to share.
          </p>
          <form className="onboarding__form" onSubmit={handleMake}>
            <Input
              id="className"
              name="className"
              label="Class name"
              placeholder="e.g. Acme Inc."
              required
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />
            {makeClass.isError && (
              <p className="auth__error">{getErrorMessage(makeClass.error)}</p>
            )}
            <Button type="submit" disabled={makeClass.isPending || !className.trim()}>
              {makeClass.isPending ? 'Creating…' : 'Create class'}
            </Button>
          </form>
        </section>

        <section className="onboarding__card">
          <h2 className="onboarding__card-title">Join a class</h2>
          <p className="onboarding__card-text">
            Already have a Class ID and invitation code? Join an existing class as a member.
          </p>
          <Button variant="ghost" onClick={() => navigate('/onboarding/join')}>
            Join with a code
          </Button>
        </section>
      </div>
    </div>
  )
}
