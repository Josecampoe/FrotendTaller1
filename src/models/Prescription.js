export class Medication {
  constructor({ name, dose, duration, frequency }) {
    this.name = name
    this.dose = dose
    this.duration = duration
    this.frequency = frequency
  }
}

export class Prescription {
  constructor({ id, patientId, doctorName, date, medications, notes }) {
    this.id = id
    this.patientId = patientId
    this.doctorName = doctorName
    this.date = date
    this.medications = (medications || []).map(m => new Medication(m))
    this.notes = notes
  }

  static fromApi(data) {
    return new Prescription({
      id: data.id,
      patientId: data.patientId,
      doctorName: data.doctorName,
      date: data.date,
      medications: data.medications,
      notes: data.notes,
    })
  }
}
