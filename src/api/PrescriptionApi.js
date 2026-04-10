import apiClient from './ApiClient.js'
import { Prescription } from '../models/Prescription.js'

class PrescriptionApi {
  async generatePrescription(patientId, medications) {
    const data = await apiClient.post('/api/clinica/prescripcion', {
      patientId,
      medications,
    })
    return Prescription.fromApi(data)
  }
}

export default new PrescriptionApi()
