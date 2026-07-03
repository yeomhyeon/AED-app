import {
  Activity,
  Battery,
  ClipboardCheck,
  Droplet,
  HeartPulse,
  Scissors,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { Supply, SupplyStatus } from '../types'
import { StatusBadge, type Tone } from './StatusBadge'
import { supplyStatusKo } from '../labels'

const icons: Record<string, LucideIcon> = {
  Battery,
  Zap,
  HeartPulse,
  ShieldCheck,
  Scissors,
  Droplet,
  Activity,
  ClipboardCheck,
}

type Skin = 'white' | 'black' | 'red'

// 정상=White, 교체 예정·충전 필요=Black, 재고 부족=Red
function skinFor(s: SupplyStatus): Skin {
  if (s === 'Low stock') return 'red'
  if (s === 'Replace soon' || s === 'Charge required') return 'black'
  return 'white'
}

const skins: Record<Skin, { card: string; sub: string; iconWrap: string; title: string }> = {
  white: { card: 'bg-white border border-slate-100', sub: 'text-graytext', iconWrap: 'bg-primary-soft text-primary', title: 'text-ink' },
  black: { card: 'bg-gradient-to-br from-blackcard to-darkgray border-0', sub: 'text-white/60', iconWrap: 'bg-white/10 text-white', title: 'text-white' },
  red: { card: 'bg-gradient-to-br from-primary to-primary-dark border-0', sub: 'text-white/80', iconWrap: 'bg-white/20 text-white', title: 'text-white' },
}

const badgeTone: Record<Skin, Tone> = { white: 'success', black: 'onred', red: 'onred' }

export function SuppliesCard({ supply, onCheck }: { supply: Supply; onCheck?: (s: Supply) => void }) {
  const Icon = icons[supply.icon] ?? ClipboardCheck
  const skin = skins[skinFor(supply.status)]
  const dark = skinFor(supply.status) !== 'white'

  return (
    <div
      className={`flex flex-col rounded-[24px] p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover ${skin.card}`}
    >
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${skin.iconWrap}`}>
          <Icon className="h-[22px] w-[22px]" strokeWidth={1.9} />
        </div>
        <StatusBadge label={supplyStatusKo[supply.status]} tone={dark ? 'onred' : badgeTone.white} pulse={skinFor(supply.status) === 'red'} />
      </div>

      <p className={`mt-3 text-[17px] font-extrabold tracking-tight ${skin.title}`}>{supply.name}</p>
      <p className={`text-[13px] font-medium ${skin.sub}`}>{supply.quantity}</p>

      {typeof supply.battery === 'number' && (
        <div className="mt-2.5">
          <div className={`mb-1.5 flex items-center justify-between text-[12px] font-semibold ${skin.sub}`}>
            <span>배터리</span>
            <span className={skin.title}>{supply.battery}%</span>
          </div>
          <div className={`h-2 w-full overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-slate-100'}`}>
            <div className={`h-full rounded-full ${dark ? 'bg-white' : 'bg-primary'}`} style={{ width: `${supply.battery}%` }} />
          </div>
        </div>
      )}

      <div className={`mt-auto flex items-center justify-between pt-3 text-[13px] font-medium ${skin.sub}`}>
        <span>{supply.expiry ? `유효기간 ${supply.expiry}` : `담당 ${supply.owner}`}</span>
        <button
          type="button"
          onClick={() => onCheck?.(supply)}
          className={`press rounded-full px-3 py-1.5 text-[12px] font-bold ${
            dark ? 'bg-white text-ink' : 'bg-blackcard text-white'
          }`}
        >
          점검
        </button>
      </div>
    </div>
  )
}
