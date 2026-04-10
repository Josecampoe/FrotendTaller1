import patientApi from '../api/PatientApi.js'

class AuthService {
  async login(documentNumber, password) {
    const response = await patientApi.login({ documentNumber, password })
    localStorage.setItem('auth_token', response.token)
    localStorage.setItem('patient_id', response.patientId)
    localStorage.setItem('patient_name', response.patientName)
    return response
  }

  async register(patientData) {
    const patient = await patientApi.register(patientData)
    return patient
  }

  logout() {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('patient_id')
    localStorage.removeItem('patient_name')
  }

  isAuthenticated() {
    return !!localStorage.getItem('auth_token')
  }

  getCurrentPatientId() {
    return localStorage.getItem('patient_id')
  }

  getCurrentPatientName() {
    return localStorage.getItem('patient_name')
  }
}

export default new AuthService()
