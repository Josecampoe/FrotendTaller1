import { createContext, useContext, useState, useCallback } from 'react'
import authService from '../services/AuthService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(authService.isAuthenticated())
  const [patientId, setPatientId] = useState(authService.getCurrentPatientId())
  const [patientName, setPatientName] = useState(authService.getCurrentPatientName())
  const [error, setError] = useState(null)

  const login = useCallback(async (documentNumber, password) => {
    setError(null)
    try {
      const response = await authService.login(documentNumber, password)
      setIsAuthenticated(true)
      setPatientId(response.patientId)
      setPatientName(response.patientName)
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }, [])

  const register = useCallback(async (patientData) => {
    setError(null)
    try {
      const patient = await authService.register(patientData)
      return patient
    } catch (err) {
      setError(err.message)
      throw err
    }
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setIsAuthenticated(false)
    setPatientId(null)
    setPatientName(null)
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated, patientId, patientName, login, register, logout, error, setError }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
