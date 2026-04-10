export default function AlertMessage({ type = 'error', message, onClose }) {
  const styles = {
    error: 'bg-red-50 border-red-400 text-red-700',
    success: 'bg-green-50 border-green-400 text-green-700',
    info: 'bg-blue-50 border-blue-400 text-blue-700',
    warning: 'bg-yellow-50 border-yellow-400 text-yellow-700',
  }

  if (!message) return null

  return (
    <div className={`border-l-4 p-4 rounded flex items-start justify-between gap-2 ${styles[type]}`}>
      <p className="text-sm">{message}</p>
      {onClose && (
        <button onClick={onClose} className="text-lg leading-none font-bold opacity-60 hover:opacity-100">×</button>
      )}
    </div>
  )
}
