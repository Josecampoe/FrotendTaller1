# Backend API Endpoints Required

This document lists all the API endpoints that the backend must implement for the frontend to work correctly.

**Base URL:** Configured via `VITE_API_URL` environment variable

---

## Authentication & Patient Management

### POST `/api/clinic/patient`
Register a new patient.

**Request Body:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "documentNumber": "string",
  "email": "string",
  "phone": "string",
  "birthDate": "string (YYYY-MM-DD)",
  "bloodType": "string",
  "password": "string"
}
```

**Response:** Patient object with `id`

---

### POST `/api/clinic/patient/login`
Authenticate a patient.

**Request Body:**
```json
{
  "documentNumber": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "token": "string",
  "patientId": "string",
  "patientName": "string"
}
```

---

### GET `/api/clinic/patient/{patientId}`
Get patient profile by ID.

**Response:** Patient object

---

## Configuration Endpoints

### GET `/api/clinic/specialties`
Get list of available medical specialties.

**Response:**
```json
["General Medicine", "Cardiology", "Pediatrics", "Dermatology", "Neurology"]
```

---

### GET `/api/clinic/blood-types`
Get list of available blood types.

**Response:**
```json
["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
```

---

### GET `/api/clinic/available-exams`
Get list of available laboratory exams.

**Response:**
```json
["complete_blood_count", "blood_glucose", "lipid_profile"]
```

---

## Appointments

### GET `/api/clinic/doctors`
Get doctors by specialty.

**Query Parameters:**
- `specialty`: string (required)

**Response:** Array of Doctor objects
```json
[
  {
    "id": "string",
    "name": "string",
    "specialty": "string",
    "availableSlots": ["2026-05-20T09:00", "2026-05-20T10:00"]
  }
]
```

---

### POST `/api/clinic/appointment`
Schedule a new appointment.

**Request Body:**
```json
{
  "patientId": "string",
  "specialty": "string",
  "doctorId": "string",
  "date": "string (YYYY-MM-DD)",
  "time": "string (HH:mm)"
}
```

**Response:** Appointment object
```json
{
  "id": "string",
  "patientId": "string",
  "doctorId": "string",
  "doctorName": "string",
  "specialty": "string",
  "date": "string",
  "time": "string",
  "status": "string",
  "reminder": "string (optional)"
}
```

---

### DELETE `/api/clinic/appointment/{appointmentId}`
Cancel an appointment.

**Response:** Success confirmation

---

## Clinical History

### GET `/api/clinic/history/{patientId}`
Get complete clinical history for a patient.

**Response:**
```json
{
  "patientId": "string",
  "allergies": ["string"],
  "consultations": [
    {
      "id": "string",
      "date": "string",
      "doctorName": "string",
      "specialty": "string",
      "diagnosis": "string",
      "notes": "string",
      "allergies": ["string"]
    }
  ],
  "prescriptions": [
    {
      "id": "string",
      "patientId": "string",
      "doctorName": "string",
      "date": "string",
      "medications": [
        {
          "name": "string",
          "dose": "string",
          "frequency": "string",
          "duration": "string"
        }
      ],
      "notes": "string"
    }
  ],
  "labResults": [
    {
      "id": "string",
      "patientId": "string",
      "requestDate": "string",
      "resultDate": "string",
      "examType": "string",
      "tests": [
        {
          "name": "string",
          "value": number,
          "unit": "string",
          "referenceMin": number,
          "referenceMax": number
        }
      ]
    }
  ],
  "pastAppointments": [/* Appointment objects */]
}
```

---

## Prescriptions

### POST `/api/clinic/prescription`
Generate a new prescription.

**Request Body:**
```json
{
  "patientId": "string",
  "medications": [
    {
      "name": "string",
      "dose": "string",
      "frequency": "string",
      "duration": "string"
    }
  ]
}
```

**Response:** Prescription object

---

## Laboratory

### POST `/api/clinic/laboratory`
Request laboratory exams.

**Request Body:**
```json
{
  "patientId": "string",
  "exams": ["complete_blood_count", "blood_glucose"]
}
```

**Response:** LabResult object with simulated test results

---

## Notes

- All endpoints should return appropriate HTTP status codes
- Authentication endpoints should use JWT tokens
- Protected endpoints should validate the `Authorization: Bearer {token}` header
- Error responses should include a `message` field
- All dates should use ISO 8601 format
