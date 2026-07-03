import type { RobotStatus } from '../types'
import { robotStatusKo } from '../labels'

type Tone = 'primary' | 'success' | 'warning' | 'emergency' | 'neutral' | 'dark' | 'onred'

const toneMap: Record<Tone, string> = {
  primary: 'bg-primary-soft text-primary ring-primary/15',
  success: 'bg-success-soft text-success ring-success/20',
  warning: 'bg-warning-soft text-amber-600 ring-warning/25',
  emergency: 'bg-primary text-white ring-white/10',
  neutral: 'bg-slate-100 text-slate-600 ring-slate-200',
  dark: 'bg-blackcard text-white ring-white/10',
  onred: 'bg-white/20 text-white ring-white/25',
}

const dotMap: Record<Tone, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  emergency: 'bg-white',
  neutral: 'bg-slate-400',
  dark: 'bg-white',
  onred: 'bg-white',
}

const statusTone: Record<RobotStatus, Tone> = {
  Available: 'success',
  'On Patrol': 'primary',
  Charging: 'neutral',
  'On Dispatch': 'emergency',
  Maintenance: 'dark',
  Offline: 'neutral',
}

export function StatusBadge({
  label,
  tone = 'neutral',
  dot = true,
  pulse = false,
  className = '',
}: {
  label: string
  tone?: Tone
  dot?: boolean
  pulse?: boolean
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${toneMap[tone]} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotMap[tone]} ${pulse ? 'animate-blink' : ''}`} />}
      {label}
    </span>
  )
}

export function RobotStatusBadge({ status }: { status: RobotStatus }) {
  const tone = statusTone[status]
  const pulse = status === 'On Dispatch'
  return <StatusBadge label={robotStatusKo[status]} tone={tone} pulse={pulse} />
}

export { statusTone }
export type { Tone }
