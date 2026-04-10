import apiClient from './ApiClient.js'

class ConfigApi {
  async getSpecialties() {
    return apiClient.get('/api/clinica/especialidades')
  }

  async getBloodTypes() {
    return apiClient.get('/api/clinica/tipos-sangre')
  }

  async getAvailableExams() {
    return apiClient.get('/api/clinica/examenes-disponibles')
  }
}

export default new ConfigApi()
