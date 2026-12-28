import { Navigate, useLocation } from 'react-router-dom'
import { getSession } from '../services/authService'

// Sends visitors to the login page unless they are signed in with the right role
export default function RequireRole({ role, children }) {
  const { pathname, search } = useLocation()
  if (getSession()?.role === role) return children
  return <Navigate to={`/login?role=${role}&next=${encodeURIComponent(pathname + search)}`} replace />
}
