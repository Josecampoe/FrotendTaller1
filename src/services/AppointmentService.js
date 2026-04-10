import appointmentApi from '../api/AppointmentApi.js'

class AppointmentService {
  async fetchDoctorsBySpecialty(specialty) {
    if (!specialty) throw new Error('Debe seleccionar una especialidad')
    return appointmentApi.getDoctorsBySpecialty(specialty)
  }

  async bookAppointment(patientId, specialty, doctorId, date, time) {
    if (!patientId || !specialty || !doctorId || !date || !time) {
      throw new Error('Todos los campos son requeridos para agendar una cita')
    }
    return appointmentApi.scheduleAppointment(patientId, specialty, doctorId, date, time)
  }

  async cancelAppointment(appointmentId) {
    if (!appointmentId) throw new Error('ID de cita inválido')
    return appointmentApi.cancelAppointment(appointmentId)
  }
}

export default new AppointmentService()
