import { AlertTriangle, Bell, Info, type LucideIcon } from 'lucide-react'
import type { AlertItem, AlertLevel } from '../types'

const config: Record<AlertLevel, { icon: LucideIcon; wrap: string; title: string; time: string; iconWrap: string }> = {
  info: {
    icon: Info,
    wrap: 'bg-white border border-slate-100',
    title: 'text-ink',
    time: 'text-graytext',
    iconWrap: 'bg-primary-soft text-primary',
  },
  warning: {
    icon: AlertTriangle,
    wrap: 'bg-gradient-to-br from-blackcard to-darkgray border-0',
    title: 'text-white',
    time: 'text-white/50',
    iconWrap: 'bg-white/10 text-white',
  },
  critical: {
    icon: Bell,
    wrap: 'bg-gradient-to-br from-primary to-primary-dark border-0',
    title: 'text-white',
    time: 'text-white/70',
    iconWrap: 'bg-white/20 text-white',
  },
}

export function AlertCard({ alert }: { alert: AlertItem }) {
  const c = config[alert.level]
  const Icon = c.icon
  return (
    <div
      className={`flex items-center gap-4 rounded-[22px] p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover ${c.wrap}`}
    >
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${c.iconWrap}`}>
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <div className="min-w-0 flex-1">
        <p className={`text-[15px] font-bold leading-snug ${c.title}`}>{alert.title}</p>
        <p className={`mt-0.5 text-[12px] font-medium ${c.time}`}>{alert.time}</p>
      </div>
    </div>
  )
}
