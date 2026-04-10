export class LabTest {
  constructor({ name, value, unit, referenceMin, referenceMax, status }) {
    this.name = name
    this.value = value
    this.unit = unit
    this.referenceMin = referenceMin
    this.referenceMax = referenceMax
    this.status = status
  }

  get isNormal() {
    return this.value >= this.referenceMin && this.value <= this.referenceMax
  }

  get statusLabel() {
    if (this.value < this.referenceMin) return 'BAJO'
    if (this.value > this.referenceMax) return 'ALTO'
    return 'NORMAL'
  }
}

export class LabResult {
  constructor({ id, patientId, requestDate, resultDate, examType, tests }) {
    this.id = id
    this.patientId = patientId
    this.requestDate = requestDate
    this.resultDate = resultDate
    this.examType = examType
    this.tests = (tests || []).map(t => new LabTest(t))
  }

  static fromApi(data) {
    return new LabResult({
      id: data.id,
      patientId: data.patientId,
      requestDate: data.requestDate,
      resultDate: data.resultDate,
      examType: data.examType,
      tests: data.tests,
    })
  }
}
