import apiClient from './ApiClient.js'
import { Patient } from '../models/Patient.js'

class PatientApi {
  async register(patientData) {
    const data = await apiClient.post('/api/clinica/paciente', patientData)
    return Patient.fromApi(data)
  }

  async getProfile(patientId) {
    const data = await apiClient.get(`/api/clinica/paciente/${patientId}`)
    return Patient.fromApi(data)
  }

  async login(credentials) {
    const data = await apiClient.post('/api/clinica/paciente/login', credentials)
    return data
  }
}

export default new PatientApi()
