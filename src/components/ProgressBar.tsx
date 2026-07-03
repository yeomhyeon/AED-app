export function ProgressBar({
  value,
  tone,
  className = '',
}: {
  value: number
  tone?: 'auto' | 'primary' | 'success' | 'warning' | 'emergency'
  className?: string
}) {
  const resolved =
    tone && tone !== 'auto'
      ? tone
      : value <= 20
        ? 'emergency'
        : value <= 50
          ? 'warning'
          : 'success'
  const barColor: Record<string, string> = {
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    emergency: 'bg-primary',
  }
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-slate-100 ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ${barColor[resolved]}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  )
}
