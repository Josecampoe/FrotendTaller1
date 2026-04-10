import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { Stethoscope, Eye } from 'lucide-react'
import AlertMessage from '../components/AlertMessage.jsx'

export default function LoginPage() {
  const { login, enterDemoMode, error, setError } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ documentNumber: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setError(null)
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const success = await login(form.documentNumber, form.password)
    setLoading(false)
    if (success) navigate('/dashboard')
  }

  const handleDemo = () => {
    enterDemoMode()
    // small timeout lets React flush state before navigating
    setTimeout(() => navigate('/dashboard'), 0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-600 text-white rounded-full p-3 mb-3">
            <Stethoscope size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Clínica Médica</h1>
          <p className="text-gray-500 text-sm mt-1">Portal del Paciente</p>
        </div>

        {/* Demo banner */}
        <button
          onClick={handleDemo}
          className="w-full mb-4 flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-700 font-semibold py-2.5 rounded-lg transition text-sm"
        >
          <Eye size={18} />
          Ver demo sin iniciar sesión
        </button>

        <div className="flex items-center gap-3 mb-4">
          <hr className="flex-1 border-gray-200" />
          <span className="text-xs text-gray-400">o inicia sesión</span>
          <hr className="flex-1 border-gray-200" />
        </div>

        <AlertMessage type="error" message={error} onClose={() => setError(null)} />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Número de Documento</label>
            <input
              type="text"
              name="documentNumber"
              value={form.documentNumber}
              onChange={handleChange}
              required
              placeholder="Ej: 1234567890"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-60"
          >
            {loading ? 'Ingresando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-blue-600 hover:underline font-medium">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  )
}
