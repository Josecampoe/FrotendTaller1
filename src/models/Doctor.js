export class Doctor {
  constructor({ id, name, specialty, availableSlots }) {
    this.id = id
    this.name = name
    this.specialty = specialty
    this.availableSlots = availableSlots || []
  }

  static fromApi(data) {
    return new Doctor({
      id: data.id,
      name: data.name,
      specialty: data.specialty,
      availableSlots: data.availableSlots || [],
    })
  }
}
