export class Appointment {
  constructor({ id, patientId, doctorId, doctorName, specialty, date, time, status, reminder }) {
    this.id = id
    this.patientId = patientId
    this.doctorId = doctorId
    this.doctorName = doctorName
    this.specialty = specialty
    this.date = date
    this.time = time
    this.status = status
    this.reminder = reminder
  }

  get isUpcoming() {
    const appointmentDate = new Date(`${this.date}T${this.time}`)
    return appointmentDate >= new Date()
  }

  get isPast() {
    return !this.isUpcoming
  }

  static fromApi(data) {
    return new Appointment({
      id: data.id,
      patientId: data.patientId,
      doctorId: data.doctorId,
      doctorName: data.doctorName,
      specialty: data.specialty,
      date: data.date,
      time: data.time,
      status: data.status,
      reminder: data.reminder,
    })
  }
}
