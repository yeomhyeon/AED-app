import { Battery, Bot, ChevronRight, MapPin } from 'lucide-react'
import type { Robot } from '../types'
import { RobotStatusBadge } from './StatusBadge'
import { aedStatusKo } from '../labels'

// 상태별 카드 스킨: Available/Patrol=White, Dispatching=Red, Maintenance=Black, Charging/Offline=Gray
type Skin = 'white' | 'red' | 'black' | 'gray'

function skinFor(r: Robot): Skin {
  switch (r.status) {
    case 'On Dispatch':
      return 'red'
    case 'Maintenance':
      return 'black'
    case 'Charging':
    case 'Offline':
      return 'gray'
    default:
      return 'white'
  }
}

const skins: Record<Skin, { card: string; sub: string; iconWrap: string; line: string; chev: string }> = {
  white: {
    card: 'bg-white border border-slate-100 text-ink',
    sub: 'text-graytext',
    iconWrap: 'bg-primary-soft text-primary',
    line: 'text-ink',
    chev: 'text-slate-300',
  },
  gray: {
    card: 'bg-cardgray border border-slate-200 text-ink',
    sub: 'text-graytext',
    iconWrap: 'bg-white text-primary',
    line: 'text-ink',
    chev: 'text-slate-400',
  },
  red: {
    card: 'bg-gradient-to-br from-primary to-primary-dark border-0 text-white',
    sub: 'text-white/80',
    iconWrap: 'bg-white/20 text-white',
    line: 'text-white',
    chev: 'text-white/70',
  },
  black: {
    card: 'bg-gradient-to-br from-blackcard to-darkgray border-0 text-white',
    sub: 'text-white/60',
    iconWrap: 'bg-white/10 text-white',
    line: 'text-white',
    chev: 'text-white/50',
  },
}

export function RobotCard({ robot, onClick }: { robot: Robot; onClick?: (r: Robot) => void }) {
  const skin = skins[skinFor(robot)]
  const aedWarn = robot.aed !== 'Ready'

  return (
    <button
      type="button"
      onClick={() => onClick?.(robot)}
      className={`press group flex w-full items-center gap-4 rounded-[24px] p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover ${skin.card}`}
    >
      <div className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-2xl ${skin.iconWrap}`}>
        <Bot className="h-6 w-6" strokeWidth={1.9} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2.5">
          <span className="text-[17px] font-extrabold tracking-tight">Robot {robot.id}</span>
          <RobotStatusBadge status={robot.status} />
        </div>
        <div className={`mt-1.5 flex items-center gap-1.5 text-[13px] font-medium ${skin.sub}`}>
          <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.9} />
          <span className="truncate">위치: {robot.location}</span>
        </div>
        <div className={`mt-1 flex items-center gap-1.5 text-[13px] font-semibold ${skin.line}`}>
          <span className={aedWarn ? 'font-extrabold text-primary' : ''}>{aedStatusKo[robot.aed]}</span>
          <span className={skin.sub}>·</span>
          <Battery className="h-4 w-4" strokeWidth={1.9} />
          <span>배터리 {robot.battery}%</span>
        </div>
      </div>

      <ChevronRight className={`h-5 w-5 shrink-0 ${skin.chev} transition-transform group-hover:translate-x-0.5`} strokeWidth={2} />
    </button>
  )
}
