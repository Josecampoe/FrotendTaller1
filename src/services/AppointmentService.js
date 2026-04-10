import appointmentApi from '../api/AppointmentApi.js'

class AppointmentService {
  async fetchDoctorsBySpecialty(specialty) {
    if (!specialty) throw new Error('A specialty must be selected')
    return appointmentApi.getDoctorsBySpecialty(specialty)
  }

  async bookAppointment(patientId, specialty, doctorId, date, time) {
    if (!patientId || !specialty || !doctorId || !date || !time) {
      throw new Error('All fields are required to schedule an appointment')
    }
    return appointmentApi.scheduleAppointment(patientId, specialty, doctorId, date, time)
  }

  async cancelAppointment(appointmentId) {
    if (!appointmentId) throw new Error('Invalid appointment ID')
    return appointmentApi.cancelAppointment(appointmentId)
  }
}

export default new AppointmentService()
