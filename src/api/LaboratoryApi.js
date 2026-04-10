import apiClient from './ApiClient.js'
import { LabResult } from '../models/LabResult.js'

class LaboratoryApi {
  async requestExams(patientId, exams) {
    const data = await apiClient.post('/api/clinica/laboratorio', {
      patientId,
      exams,
    })
    return LabResult.fromApi(data)
  }
}

export default new LaboratoryApi()
