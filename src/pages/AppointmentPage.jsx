import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import appointmentService from '../services/AppointmentService.js'
import configApi from '../api/ConfigApi.js'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import AlertMessage from '../components/AlertMessage.jsx'
import { Calendar, CheckCircle } from 'lucide-react'

export default function AppointmentPage() {
  const { patientId } = useAuth()
  const [specialties, setSpecialties] = useState([])
  const [specialty, setSpecialty] = useState('')
  const [doctors, setDoctors] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedSlot, setSelectedSlot] = useState('')
  const [date, setDate] = useState('')
  const [loadingSpecialties, setLoadingSpecialties] = useState(true)
  const [loadingDoctors, setLoadingDoctors] = useState(false)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    configApi.getSpecialties()
      .then(setSpecialties)
      .catch(err => setError(err.message))
      .finally(() => setLoadingSpecialties(false))
  }, [])

  useEffect(() => {
    if (!specialty) return
    setLoadingDoctors(true)
    setDoctors([])
    setSelectedDoctor('')
    setSelectedSlot('')
    appointmentService.fetchDoctorsBySpecialty(specialty)
      .then(setDoctors)
      .catch(err => setError(err.message))
      .finally(() => setLoadingDoctors(false))
  }, [specialty])

  const availableSlots = doctors.find(d => d.id === selectedDoctor)?.availableSlots || []

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoadingSubmit(true)
    try {
      const [slotDate, slotTime] = selectedSlot.split('T')
      const appointment = await appointmentService.bookAppointment(
        patientId, specialty, selectedDoctor, slotDate || date, slotTime || '08:00'
      )
      setSuccess(`Cita agendada con éxito para el ${appointment.date} a las ${appointment.time}. ${appointment.reminder || ''}`)
      setSpecialty('')
      setDoctors([])
      setSelectedDoctor('')
      setSelectedSlot('')
      setDate('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingSubmit(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Calendar size={24} className="text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-800">Agendar Nueva Cita</h1>
      </div>

      <AlertMessage type="error" message={error} onClose={() => setError(null)} />
      <AlertMessage type="success" message={success} onClose={() => setSuccess(null)} />

      {loadingSpecialties ? (
        <LoadingSpinner message="Cargando especialidades..." />
      ) : (
        <div className="bg-white rounded-xl shadow p-6 mt-4">
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Especialidad</label>
              <select value={specialty} onChange={e => setSpecialty(e.target.value)} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Seleccionar especialidad</option>
                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

          {loadingDoctors && <LoadingSpinner message="Buscando médicos disponibles..." />}

          {doctors.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Médico</label>
              <select value={selectedDoctor} onChange={e => setSelectedDoctor(e.target.value)} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Seleccionar médico</option>
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>Dr. {d.name}</option>
                ))}
              </select>
            </div>
          )}

          {selectedDoctor && availableSlots.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Horario Disponible</label>
              <div className="grid grid-cols-3 gap-2">
                {availableSlots.map(slot => (
                  <button key={slot} type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`text-sm py-2 px-3 rounded-lg border transition ${
                      selectedSlot === slot
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                    }`}>
                    {slot.replace('T', ' ')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedDoctor && availableSlots.length === 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha preferida</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} required
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          )}

          <button type="submit" disabled={loadingSubmit || !specialty || !selectedDoctor || (!selectedSlot && !date)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2">
            <CheckCircle size={18} />
            {loadingSubmit ? 'Agendando...' : 'Confirmar Cita'}
          </button>
        </form>
      </div>
      )}
    </div>
  )
}
