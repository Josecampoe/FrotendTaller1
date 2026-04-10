import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import clinicalHistoryService from '../services/ClinicalHistoryService.js'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import AlertMessage from '../components/AlertMessage.jsx'
import LabResultBadge from '../components/LabResultBadge.jsx'
import { FileText, Pill, FlaskConical, Stethoscope } from 'lucide-react'

const TABS = [
  { key: 'consultas', label: 'Consultas', icon: <Stethoscope size={16} /> },
  { key: 'prescripciones', label: 'Prescripciones', icon: <Pill size={16} /> },
  { key: 'laboratorios', label: 'Laboratorios', icon: <FlaskConical size={16} /> },
]

export default function ClinicalHistoryPage() {
  const { patientId } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'consultas')
  const [history, setHistory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    clinicalHistoryService.getFullHistory(patientId)
      .then(setHistory)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [patientId])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSearchParams({ tab })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-6">
        <FileText size={24} className="text-green-600" />
        <h1 className="text-2xl font-bold text-gray-800">Historia Clínica</h1>
      </div>

      <AlertMessage type="error" message={error} onClose={() => setError(null)} />

      {/* Alergias */}
      {history?.allergies?.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <p className="text-sm font-semibold text-red-700 mb-1">⚠️ Alergias registradas:</p>
          <div className="flex flex-wrap gap-2">
            {history.allergies.map((a, i) => (
              <span key={i} className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">{a}</span>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b mb-6">
        {TABS.map(tab => (
          <button key={tab.key} onClick={() => handleTabChange(tab.key)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition ${
              activeTab === tab.key
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {loading ? <LoadingSpinner message="Cargando historia clínica..." /> : (
        <>
          {/* Consultas */}
          {activeTab === 'consultas' && (
            <div className="space-y-4">
              {(!history?.consultations || history.consultations.length === 0) ? (
                <p className="text-gray-400 text-sm">No hay consultas registradas.</p>
              ) : history.consultations.map(c => (
                <div key={c.id} className="bg-white rounded-xl shadow p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-800">{c.specialty}</p>
                      <p className="text-sm text-gray-500">Dr. {c.doctorName} — {c.date}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-gray-700"><span className="font-medium">Diagnóstico:</span> {c.diagnosis}</p>
                  {c.notes && <p className="mt-1 text-sm text-gray-500">{c.notes}</p>}
                  {c.allergies?.length > 0 && (
                    <div className="mt-2 flex gap-2 flex-wrap">
                      {c.allergies.map((a, i) => (
                        <span key={i} className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full">{a}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Prescripciones */}
          {activeTab === 'prescripciones' && (
            <div className="space-y-4">
              {(!history?.prescriptions || history.prescriptions.length === 0) ? (
                <p className="text-gray-400 text-sm">No hay prescripciones registradas.</p>
              ) : history.prescriptions.map(p => (
                <div key={p.id} className="bg-white rounded-xl shadow p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-gray-800">Prescripción</p>
                      <p className="text-sm text-gray-500">Dr. {p.doctorName} — {p.date}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {p.medications.map((m, i) => (
                      <div key={i} className="bg-orange-50 border border-orange-100 rounded-lg p-3 text-sm">
                        <p className="font-medium text-orange-800">{m.name}</p>
                        <p className="text-orange-600">Dosis: {m.dose} — Frecuencia: {m.frequency} — Duración: {m.duration}</p>
                      </div>
                    ))}
                  </div>
                  {p.notes && <p className="mt-2 text-sm text-gray-500">{p.notes}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Laboratorios */}
          {activeTab === 'laboratorios' && (
            <div className="space-y-4">
              {(!history?.labResults || history.labResults.length === 0) ? (
                <p className="text-gray-400 text-sm">No hay resultados de laboratorio.</p>
              ) : history.labResults.map(result => (
                <div key={result.id} className="bg-white rounded-xl shadow p-5">
                  <div className="mb-3">
                    <p className="font-semibold text-gray-800">{result.examType}</p>
                    <p className="text-sm text-gray-500">Solicitado: {result.requestDate} — Resultado: {result.resultDate}</p>
                  </div>
                  <div className="space-y-2">
                    {result.tests.map((t, i) => (
                      <LabResultBadge key={i} test={t} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
