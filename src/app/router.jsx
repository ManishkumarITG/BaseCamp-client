import { Navigate, Outlet, Route, Routes } from 'react-router-dom'

import BasecampShell from '../components/layout/BasecampShell'
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage'
import LoginPage from '../features/auth/pages/LoginPage'
import RegisterPage from '../features/auth/pages/RegisterPage'
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage'
import VerifyEmailPage from '../features/auth/pages/VerifyEmailPage'
import JoinClassPage from '../features/class/pages/JoinClassPage'
import OnboardingPage from '../features/class/pages/OnboardingPage'
import HomePage from '../features/dashboard/pages/HomePage'
import CardDetailPage from '../features/team/pages/CardDetailPage'
import CardTablePage from '../features/team/pages/CardTablePage'
import DocsPage from '../features/team/pages/DocsPage'
import TeamSpacePage from '../features/team/pages/TeamSpacePage'
import TodosPage from '../features/team/pages/TodosPage'
import { selectHasClass, selectIsAuthenticated, useAuthStore } from '../store/authStore'

// Authenticated + in a class. Classless users go to onboarding (the one-class rule).
function RequireClass({ children }) {
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const hasClass = useAuthStore(selectHasClass)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!hasClass) return <Navigate to="/onboarding" replace />
  return children
}

// Authenticated but NOT yet in a class. Members of a class can't make/join another.
function RequireNoClass({ children }) {
  const isAuthenticated = useAuthStore(selectIsAuthenticated)
  const hasClass = useAuthStore(selectHasClass)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (hasClass) return <Navigate to="/dashboard" replace />
  return children
}

// The in-app layout: everything inside the Basecamp chrome, behind RequireClass.
function WorkspaceLayout() {
  return (
    <RequireClass>
      <BasecampShell>
        <Outlet />
      </BasecampShell>
    </RequireClass>
  )
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route
        path="/onboarding"
        element={
          <RequireNoClass>
            <OnboardingPage />
          </RequireNoClass>
        }
      />
      <Route
        path="/onboarding/join"
        element={
          <RequireNoClass>
            <JoinClassPage />
          </RequireNoClass>
        }
      />

      <Route element={<WorkspaceLayout />}>
        <Route path="/dashboard" element={<HomePage />} />
        <Route path="/teams/:teamId" element={<TeamSpacePage />} />
        <Route path="/teams/:teamId/card-table" element={<CardTablePage />} />
        <Route path="/teams/:teamId/cards/:cardId" element={<CardDetailPage />} />
        <Route path="/teams/:teamId/todos" element={<TodosPage />} />
        <Route path="/teams/:teamId/docs" element={<DocsPage />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
