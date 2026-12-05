import { Route, Navigate } from 'react-router-dom'
import { UserPage } from '../pages/UserPage.jsx'
import { DriverPage } from '../pages/DriverPage.jsx'
import { AdminPage } from '../pages/AdminPage.jsx'
import { AdminLoginPage } from '../pages/AdminLoginPage.jsx'
import { LoginPage } from '../pages/LoginPage.jsx'
import { SignupPage } from '../pages/SignupPage.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) {
    return null
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return children
}

export const routes = (
  <>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignupPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/user" element={<UserPage />} />
      <Route path="/driver" element={<DriverPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Route>
    <Route path="/admin/login" element={<AdminLoginPage />} />
  </>
)
