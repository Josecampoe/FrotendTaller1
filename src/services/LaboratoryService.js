import laboratoryApi from '../api/LaboratoryApi.js'

const AVAILABLE_EXAMS = ['hemograma', 'glicemia', 'perfil_lipidico']

class LaboratoryService {
  getAvailableExams() {
    return AVAILABLE_EXAMS
  }

  async requestExams(patientId, selectedExams) {
    if (!patientId) throw new Error('ID de paciente requerido')
    if (!selectedExams || selectedExams.length === 0) {
      throw new Error('Debe seleccionar al menos un examen')
    }
    return laboratoryApi.requestExams(patientId, selectedExams)
  }
}

export default new LaboratoryService()
