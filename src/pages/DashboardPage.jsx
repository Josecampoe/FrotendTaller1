import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import clinicalHistoryService from '../services/ClinicalHistoryService.js'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import AlertMessage from '../components/AlertMessage.jsx'
import { Calendar, FlaskConical, FileText, PlusCircle, Pill, Activity } from 'lucide-react'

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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Bienvenido, {patientName}
          </h1>
          <p className="text-gray-600 mt-2">Resumen de tu estado médico</p>
        </div>

        <AlertMessage type="error" message={error} onClose={() => setError(null)} />

        {loading ? <LoadingSpinner message="Cargando tu información..." /> : (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Próximas Citas</p>
                    <p className="text-4xl font-bold mt-2">{upcomingAppointments.length}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                    <Calendar size={32} />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">Resultados Lab</p>
                    <p className="text-4xl font-bold mt-2">{latestLabResults.length}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                    <FlaskConical size={32} />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Estado</p>
                    <p className="text-2xl font-bold mt-2">Activo</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                    <Activity size={32} />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Próximas citas */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-xl">
                      <Calendar size={24} className="text-blue-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800">Próximas Citas</h2>
                  </div>
                  <Link to="/agendar-cita" className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors">
                    <PlusCircle size={16} /> Agendar
                  </Link>
                </div>
                {upcomingAppointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar size={48} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-400">No tienes citas próximas</p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {upcomingAppointments.map(apt => (
                      <li key={apt.id} className="border-l-4 border-blue-500 bg-blue-50/50 rounded-r-xl p-4 hover:bg-blue-50 transition-colors">
                        <p className="font-semibold text-gray-800">{apt.specialty}</p>
                        <p className="text-gray-600 text-sm mt-1">Dr. {apt.doctorName}</p>
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                          <Calendar size={14} />
                          <span>{apt.date} — {apt.time}</span>
                        </div>
                        {apt.reminder && (
                          <p className="text-blue-600 text-xs mt-2 bg-blue-100 px-2 py-1 rounded inline-block">
                            📌 {apt.reminder}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Últimos resultados de laboratorio */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-2 rounded-xl">
                      <FlaskConical size={24} className="text-purple-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-800">Últimos Resultados</h2>
                  </div>
                  <Link to="/historia-clinica?tab=laboratorios" className="text-sm text-purple-600 hover:text-purple-700 font-medium hover:underline">
                    Ver todos
                  </Link>
                </div>
                {latestLabResults.length === 0 ? (
                  <div className="text-center py-8">
                    <FlaskConical size={48} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-400">No hay resultados de laboratorio</p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {latestLabResults.map(result => (
                      <li key={result.id} className="border-l-4 border-purple-500 bg-purple-50/50 rounded-r-xl p-4 hover:bg-purple-50 transition-colors">
                        <p className="font-semibold text-gray-800">{result.examType}</p>
                        <p className="text-gray-500 text-xs mt-1">{result.resultDate}</p>
                        <div className="flex gap-2 mt-3 flex-wrap">
                          {result.tests.map((t, i) => (
                            <span key={i} className={`text-xs px-3 py-1 rounded-full font-semibold shadow-sm ${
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
            </div>

            {/* Accesos rápidos */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Accesos Rápidos</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { to: '/agendar-cita', icon: Calendar, label: 'Agendar Cita', gradient: 'from-blue-500 to-blue-600' },
                  { to: '/historia-clinica', icon: FileText, label: 'Historia Clínica', gradient: 'from-green-500 to-green-600' },
                  { to: '/historia-clinica?tab=prescripciones', icon: Pill, label: 'Prescripciones', gradient: 'from-orange-500 to-orange-600' },
                  { to: '/historia-clinica?tab=laboratorios', icon: FlaskConical, label: 'Laboratorios', gradient: 'from-purple-500 to-purple-600' },
                ].map(item => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-gradient-to-br ${item.gradient} text-white font-semibold text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300`}
                    >
                      <Icon size={28} />
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
