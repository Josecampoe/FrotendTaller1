import apiClient from './ApiClient.js'

class ConfigApi {
  async getSpecialties() {
    return apiClient.get('/api/clinic/specialties')
  }

  async getBloodTypes() {
    return apiClient.get('/api/clinic/blood-types')
  }

  async getAvailableExams() {
    return apiClient.get('/api/clinic/available-exams')
  }
}

export default new ConfigApi()
