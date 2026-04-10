import clinicalHistoryApi from '../api/ClinicalHistoryApi.js'

class ClinicalHistoryService {
  async getFullHistory(patientId) {
    if (!patientId) throw new Error('Patient ID is required')
    return clinicalHistoryApi.getFullHistory(patientId)
  }
}

export default new ClinicalHistoryService()
