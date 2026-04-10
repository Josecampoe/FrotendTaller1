import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { LogOut, Stethoscope, User, Eye } from 'lucide-react'

export default function Navbar() {
  const { patientName, logout, isDemoMode } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {isDemoMode && (
        <div className="bg-emerald-500 text-white text-center text-xs py-1.5 font-medium">
          👁 Modo Demo — estás viendo datos de ejemplo. Inicia sesión para acceder a tu cuenta real.
        </div>
      )}
      <nav className="bg-blue-700 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <Stethoscope size={24} />
            <span>Clínica Médica</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="hover:text-blue-200 text-sm">Inicio</Link>
            <Link to="/agendar-cita" className="hover:text-blue-200 text-sm">Agendar Cita</Link>
            <Link to="/historia-clinica" className="hover:text-blue-200 text-sm">Historia Clínica</Link>
            <div className="flex items-center gap-2 text-sm">
              {isDemoMode ? <Eye size={16} /> : <User size={16} />}
              <span>{patientName}</span>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-1 hover:text-red-300 text-sm">
              <LogOut size={16} />
              Salir
            </button>
          </div>
        </div>
      </nav>
    </>
  )
}
