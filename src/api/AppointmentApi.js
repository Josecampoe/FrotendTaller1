import apiClient from './ApiClient.js'
import { Appointment } from '../models/Appointment.js'
import { Doctor } from '../models/Doctor.js'

class AppointmentApi {
  async getDoctorsBySpecialty(specialty) {
    const data = await apiClient.get('/api/clinica/medicos', { especialidad: specialty })
    return data.map(d => Doctor.fromApi(d))
  }

  async scheduleAppointment(patientId, specialty, doctorId, date, time) {
    const data = await apiClient.post('/api/clinica/cita', {
      patientId,
      specialty,
      doctorId,
      date,
      time,
    })
    return Appointment.fromApi(data)
  }

  async cancelAppointment(appointmentId) {
    return apiClient.delete(`/api/clinica/cita/${appointmentId}`)
  }
}

export default new AppointmentApi()
