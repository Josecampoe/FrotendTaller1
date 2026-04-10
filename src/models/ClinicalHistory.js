import { Appointment } from './Appointment.js'
import { Prescription } from './Prescription.js'
import { LabResult } from './LabResult.js'

export class Consultation {
  constructor({ id, date, doctorName, specialty, diagnosis, notes, allergies }) {
    this.id = id
    this.date = date
    this.doctorName = doctorName
    this.specialty = specialty
    this.diagnosis = diagnosis
    this.notes = notes
    this.allergies = allergies || []
  }
}

export class ClinicalHistory {
  constructor({ patientId, consultations, prescriptions, labResults, pastAppointments, allergies }) {
    this.patientId = patientId
    this.consultations = (consultations || []).map(c => new Consultation(c))
    this.prescriptions = (prescriptions || []).map(p => Prescription.fromApi(p))
    this.labResults = (labResults || []).map(l => LabResult.fromApi(l))
    this.pastAppointments = (pastAppointments || []).map(a => Appointment.fromApi(a))
    this.allergies = allergies || []
  }

  static fromApi(data) {
    return new ClinicalHistory({
      patientId: data.patientId,
      consultations: data.consultations,
      prescriptions: data.prescriptions,
      labResults: data.labResults,
      pastAppointments: data.pastAppointments,
      allergies: data.allergies,
    })
  }
}
