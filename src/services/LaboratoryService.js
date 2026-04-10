import laboratoryApi from '../api/LaboratoryApi.js'

const AVAILABLE_EXAMS = ['complete_blood_count', 'blood_glucose', 'lipid_profile']

class LaboratoryService {
  getAvailableExams() {
    return AVAILABLE_EXAMS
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
