import apiClient from './ApiClient.js'
import { ClinicalHistory } from '../models/ClinicalHistory.js'

class ClinicalHistoryApi {
  async getFullHistory(patientId) {
    const data = await apiClient.get(`/api/clinica/historia/${patientId}`)
    return ClinicalHistory.fromApi(data)
  }
}

export default new ClinicalHistoryApi()
