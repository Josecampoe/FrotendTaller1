import clinicalHistoryApi from '../api/ClinicalHistoryApi.js'

class ClinicalHistoryService {
  async getFullHistory(patientId) {
    if (!patientId) throw new Error('ID de paciente requerido')
    return clinicalHistoryApi.getFullHistory(patientId)
  }
}

export default new ClinicalHistoryService()
