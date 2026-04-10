export class Patient {
  constructor({ id, firstName, lastName, documentNumber, email, phone, birthDate, bloodType }) {
    this.id = id
    this.firstName = firstName
    this.lastName = lastName
    this.documentNumber = documentNumber
    this.email = email
    this.phone = phone
    this.birthDate = birthDate
    this.bloodType = bloodType
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`
  }

  static fromApi(data) {
    return new Patient({
      id: data.id,
      firstName: data.firstName,
      lastName: data.lastName,
      documentNumber: data.documentNumber,
      email: data.email,
      phone: data.phone,
      birthDate: data.birthDate,
      bloodType: data.bloodType,
    })
  }
}
