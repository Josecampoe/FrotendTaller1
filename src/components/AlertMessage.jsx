import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react'

export default function AlertMessage({ type = 'error', message, onClose }) {
  const config = {
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: <AlertCircle size={20} className="text-red-500" />,
    },
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: <CheckCircle size={20} className="text-green-500" />,
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: <Info size={20} className="text-blue-500" />,
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icon: <AlertTriangle size={20} className="text-yellow-500" />,
    },
  }

  const style = config[type]

  if (!message) return null

  return (
    <div className={`${style.bg} ${style.border} border-l-4 p-4 rounded-lg flex items-start gap-3 shadow-sm animate-in slide-in-from-top-2 duration-300`}>
      {style.icon}
      <p className={`${style.text} text-sm flex-1 font-medium`}>{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className={`${style.text} opacity-60 hover:opacity-100 transition-opacity`}
        >
          <X size={18} />
        </button>
      )}
    </div>
  )
}
