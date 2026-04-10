import { createContext, useContext, useState, useCallback } from 'react'
import authService from '../services/AuthService.js'
import demoService from '../services/DemoService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(authService.isAuthenticated())
  const [patientId, setPatientId] = useState(authService.getCurrentPatientId())
  const [patientName, setPatientName] = useState(authService.getCurrentPatientName())
  const [isDemoMode, setIsDemoMode] = useState(demoService.isActive())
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
    demoService.deactivate()
    authService.logout()
    setIsAuthenticated(false)
    setPatientId(null)
    setPatientName(null)
    setIsDemoMode(false)
  }, [])

  const enterDemoMode = useCallback(() => {
    demoService.activate()
    setIsAuthenticated(true)
    setPatientId(demoService.isActive() ? localStorage.getItem('patient_id') : null)
    setPatientName(localStorage.getItem('patient_name'))
    setIsDemoMode(true)
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated, patientId, patientName, isDemoMode, login, register, logout, enterDemoMode, error, setError }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
