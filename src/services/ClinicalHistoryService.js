import clinicalHistoryApi from '../api/ClinicalHistoryApi.js'
import demoService from './DemoService.js'
import { ClinicalHistory } from '../models/ClinicalHistory.js'

class ClinicalHistoryService {
  async getFullHistory(patientId) {
    if (!patientId) throw new Error('Patient ID is required')
    if (demoService.isActive()) {
      return ClinicalHistory.fromApi(demoService.getHistory())
    }
    return clinicalHistoryApi.getFullHistory(patientId)
  }
}

export default new ClinicalHistoryService()
