/**
 * DemoService — provides in-memory mock data for demo/preview mode.
 * No backend calls are made when demo mode is active.
 */

export const DEMO_PATIENT_ID = 'demo-001'
export const DEMO_PATIENT_NAME = 'Ana Gómez (Demo)'

export const DEMO_HISTORY = {
  patientId: DEMO_PATIENT_ID,
  allergies: ['Penicillin', 'Ibuprofen'],
  consultations: [
    {
      id: 'c1',
      date: '2026-03-10',
      doctorName: 'Carlos Ruiz',
      specialty: 'Medicina General',
      diagnosis: 'Acute pharyngitis',
      notes: 'Rest and hydration recommended.',
      allergies: ['Penicillin'],
    },
    {
      id: 'c2',
      date: '2026-01-22',
      doctorName: 'Laura Méndez',
      specialty: 'Cardiología',
      diagnosis: 'Mild hypertension',
      notes: 'Low-sodium diet and moderate exercise.',
      allergies: [],
    },
  ],
  prescriptions: [
    {
      id: 'p1',
      patientId: DEMO_PATIENT_ID,
      doctorName: 'Carlos Ruiz',
      date: '2026-03-10',
      medications: [
        { name: 'Amoxicillin', dose: '500mg', frequency: 'Every 8 hours', duration: '7 days' },
        { name: 'Paracetamol', dose: '1g', frequency: 'Every 6 hours', duration: '3 days' },
      ],
      notes: 'Take with food.',
    },
    {
      id: 'p2',
      patientId: DEMO_PATIENT_ID,
      doctorName: 'Laura Méndez',
      date: '2026-01-22',
      medications: [
        { name: 'Losartan', dose: '50mg', frequency: 'Once daily', duration: '30 days' },
      ],
      notes: 'Monitor blood pressure weekly.',
    },
  ],
  labResults: [
    {
      id: 'l1',
      patientId: DEMO_PATIENT_ID,
      requestDate: '2026-03-15',
      resultDate: '2026-03-16',
      examType: 'Complete Blood Count',
      tests: [
        { name: 'Hemoglobin', value: 13.5, unit: 'g/dL', referenceMin: 12, referenceMax: 16 },
        { name: 'White Blood Cells', value: 11.2, unit: 'x10³/µL', referenceMin: 4.5, referenceMax: 11 },
        { name: 'Platelets', value: 250, unit: 'x10³/µL', referenceMin: 150, referenceMax: 400 },
      ],
    },
    {
      id: 'l2',
      patientId: DEMO_PATIENT_ID,
      requestDate: '2026-02-05',
      resultDate: '2026-02-06',
      examType: 'Lipid Profile',
      tests: [
        { name: 'Total Cholesterol', value: 210, unit: 'mg/dL', referenceMin: 0, referenceMax: 200 },
        { name: 'HDL', value: 55, unit: 'mg/dL', referenceMin: 40, referenceMax: 999 },
        { name: 'LDL', value: 140, unit: 'mg/dL', referenceMin: 0, referenceMax: 130 },
        { name: 'Triglycerides', value: 95, unit: 'mg/dL', referenceMin: 0, referenceMax: 150 },
      ],
    },
    {
      id: 'l3',
      patientId: DEMO_PATIENT_ID,
      requestDate: '2026-01-10',
      resultDate: '2026-01-11',
      examType: 'Blood Glucose',
      tests: [
        { name: 'Fasting Glucose', value: 88, unit: 'mg/dL', referenceMin: 70, referenceMax: 100 },
      ],
    },
  ],
  pastAppointments: [
    {
      id: 'a1',
      patientId: DEMO_PATIENT_ID,
      doctorId: 'd1',
      doctorName: 'Carlos Ruiz',
      specialty: 'Medicina General',
      date: '2026-05-20',
      time: '09:00',
      status: 'scheduled',
      reminder: 'Bring your insurance card.',
    },
    {
      id: 'a2',
      patientId: DEMO_PATIENT_ID,
      doctorId: 'd2',
      doctorName: 'Laura Méndez',
      specialty: 'Cardiología',
      date: '2026-06-03',
      time: '11:30',
      status: 'scheduled',
      reminder: 'Fast for 4 hours before the appointment.',
    },
    {
      id: 'a3',
      patientId: DEMO_PATIENT_ID,
      doctorId: 'd1',
      doctorName: 'Carlos Ruiz',
      specialty: 'Medicina General',
      date: '2026-01-15',
      time: '08:00',
      status: 'completed',
      reminder: null,
    },
  ],
}

class DemoService {
  activate() {
    localStorage.setItem('auth_token', 'demo-token')
    localStorage.setItem('patient_id', DEMO_PATIENT_ID)
    localStorage.setItem('patient_name', DEMO_PATIENT_NAME)
    localStorage.setItem('demo_mode', 'true')
  }

  deactivate() {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('patient_id')
    localStorage.removeItem('patient_name')
    localStorage.removeItem('demo_mode')
  }

  isActive() {
    return localStorage.getItem('demo_mode') === 'true'
  }

  getHistory() {
    return DEMO_HISTORY
  }
}

export default new DemoService()
