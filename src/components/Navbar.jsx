import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { LogOut, Stethoscope, User, Home, Calendar, FileText } from 'lucide-react'

export default function Navbar() {
  const { patientName, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { to: '/dashboard', icon: Home, label: 'Inicio' },
    { to: '/agendar-cita', icon: Calendar, label: 'Agendar Cita' },
    { to: '/historia-clinica', icon: FileText, label: 'Historia Clínica' },
  ]

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center gap-3 group">
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-xl group-hover:bg-white/20 transition-all duration-300">
              <Stethoscope size={28} className="group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="font-bold text-xl hidden sm:block">Clínica Médica</span>
          </Link>
          
          <div className="flex items-center gap-2">
            {navLinks.map(link => {
              const Icon = link.icon
              const active = isActive(link.to)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-white/20 backdrop-blur-sm shadow-lg'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden md:inline">{link.label}</span>
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <User size={18} />
              <span className="text-sm font-medium">{patientName}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/90 hover:bg-red-600 rounded-lg text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
