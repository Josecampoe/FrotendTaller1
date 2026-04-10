import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  // also check localStorage directly as fallback for demo mode timing
  const hasToken = !!localStorage.getItem('auth_token')
  return (isAuthenticated || hasToken) ? children : <Navigate to="/login" replace />
}
