export default function LabResultBadge({ test }) {
  const isNormal = test.value >= test.referenceMin && test.value <= test.referenceMax
  const isLow = test.value < test.referenceMin

  const badgeStyle = isNormal
    ? 'bg-green-100 text-green-700 border-green-300'
    : isLow
    ? 'bg-yellow-100 text-yellow-700 border-yellow-300'
    : 'bg-red-100 text-red-700 border-red-300'

  const label = isNormal ? 'NORMAL' : isLow ? 'BAJO' : 'ALTO'

  return (
    <div className="flex items-center justify-between p-3 border rounded-lg bg-white">
      <div>
        <p className="font-medium text-gray-800">{test.name}</p>
        <p className="text-sm text-gray-500">
          Referencia: {test.referenceMin} – {test.referenceMax} {test.unit}
        </p>
      </div>
      <div className="text-right">
        <p className="text-lg font-bold text-gray-800">
          {test.value} <span className="text-sm font-normal">{test.unit}</span>
        </p>
        <span className={`text-xs font-semibold px-2 py-1 rounded border ${badgeStyle}`}>
          {label}
        </span>
      </div>
    </div>
  )
}
