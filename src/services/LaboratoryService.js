import laboratoryApi from '../api/LaboratoryApi.js'
import configApi from '../api/ConfigApi.js'

class LaboratoryService {
  async getAvailableExams() {
    return configApi.getAvailableExams()
  }

  async requestExams(patientId, selectedExams) {
    if (!patientId) throw new Error('Patient ID is required')
    if (!selectedExams || selectedExams.length === 0) {
      throw new Error('At least one exam must be selected')
    }
    return laboratoryApi.requestExams(patientId, selectedExams)
  }
}

export default new LaboratoryService()
