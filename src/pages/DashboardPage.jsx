import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import clinicalHistoryService from '../services/ClinicalHistoryService.js'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import AlertMessage from '../components/AlertMessage.jsx'
import { Calendar, FlaskConical, FileText, PlusCircle } from 'lucide-react'

export default function DashboardPage() {
  const { patientId, patientName } = useAuth()
  const [history, setHistory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    clinicalHistoryService.getFullHistory(patientId)
      .then(setHistory)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [patientId])

  const upcomingAppointments = history?.pastAppointments?.filter(a => a.isUpcoming) || []
  const latestLabResults = history?.labResults?.slice(-3) || []

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Bienvenido, {patientName}</h1>
        <p className="text-gray-500 text-sm mt-1">Resumen de tu estado médico</p>
      </div>

      <AlertMessage type="error" message={error} onClose={() => setError(null)} />

      {loading ? <LoadingSpinner message="Cargando tu información..." /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Próximas citas */}
          <div className="bg-white rounded-xl shadow p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-blue-700 font-semibold">
                <Calendar size={20} />
                <span>Próximas Citas</span>
              </div>
              <Link to="/agendar-cita" className="flex items-center gap-1 text-sm text-blue-600 hover:underline">
                <PlusCircle size={16} /> Agendar
              </Link>
            </div>
            {upcomingAppointments.length === 0 ? (
              <p className="text-gray-400 text-sm">No tienes citas próximas.</p>
            ) : (
              <ul className="space-y-3">
                {upcomingAppointments.map(apt => (
                  <li key={apt.id} className="border rounded-lg p-3 text-sm">
                    <p className="font-medium text-gray-800">{apt.specialty}</p>
                    <p className="text-gray-500">Dr. {apt.doctorName}</p>
                    <p className="text-gray-500">{apt.date} — {apt.time}</p>
                    {apt.reminder && (
                      <p className="text-blue-500 text-xs mt-1">📌 {apt.reminder}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Últimos resultados de laboratorio */}
          <div className="bg-white rounded-xl shadow p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-purple-700 font-semibold">
                <FlaskConical size={20} />
                <span>Últimos Resultados</span>
              </div>
              <Link to="/historia-clinica" className="text-sm text-purple-600 hover:underline">Ver todos</Link>
            </div>
            {latestLabResults.length === 0 ? (
              <p className="text-gray-400 text-sm">No hay resultados de laboratorio.</p>
            ) : (
              <ul className="space-y-3">
                {latestLabResults.map(result => (
                  <li key={result.id} className="border rounded-lg p-3 text-sm">
                    <p className="font-medium text-gray-800">{result.examType}</p>
                    <p className="text-gray-500 text-xs">{result.resultDate}</p>
                    <div className="flex gap-2 mt-1 flex-wrap">
                      {result.tests.map((t, i) => (
                        <span key={i} className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          t.isNormal ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {t.name}: {t.value} {t.unit}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Accesos rápidos */}
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { to: '/agendar-cita', icon: <Calendar size={24} />, label: 'Agendar Cita', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
              { to: '/historia-clinica', icon: <FileText size={24} />, label: 'Historia Clínica', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
              { to: '/historia-clinica?tab=prescripciones', icon: <FileText size={24} />, label: 'Prescripciones', color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
              { to: '/historia-clinica?tab=laboratorios', icon: <FlaskConical size={24} />, label: 'Laboratorios', color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
            ].map(item => (
              <Link key={item.to} to={item.to}
                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl font-medium text-sm transition ${item.color}`}>
                {item.icon}
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
