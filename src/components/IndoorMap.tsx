import { Bot, Camera, HeartPulse, Siren, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Robot } from '../types'
import { fixedMarkers, type Floor } from '../data/map'

const robotColor: Record<string, string> = {
  Available: 'bg-primary shadow-[0_0_0_5px_rgba(242,5,5,0.18)]',
  'On Patrol': 'bg-primary shadow-[0_0_0_5px_rgba(242,5,5,0.18)]',
  'On Dispatch': 'bg-primary shadow-[0_0_0_6px_rgba(242,5,5,0.28)]',
  Charging: 'bg-slate-400 shadow-[0_0_0_5px_rgba(148,163,184,0.22)]',
  Maintenance: 'bg-blackcard shadow-[0_0_0_5px_rgba(30,30,30,0.18)]',
  Offline: 'bg-slate-500 shadow-[0_0_0_5px_rgba(100,116,139,0.2)]',
}

export function IndoorMap({
  floor,
  robots,
  selectedId,
  onSelectRobot,
  emergency,
}: {
  floor: Floor
  robots: Robot[]
  selectedId?: string
  onSelectRobot?: (r: Robot) => void
  emergency?: { robotId: string; targetX: number; targetY: number } | null
}) {
  const floorRobots = robots.filter((r) => r.floor === floor)
  const markers = fixedMarkers[floor]
  const emRobot = emergency ? floorRobots.find((r) => r.id === emergency.robotId) : undefined

  return (
    <div className="relative h-full w-full overflow-hidden rounded-4xl border border-slate-200 bg-cardgray">
      {/* grid */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.14) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* abstract rooms */}
      <div className="absolute left-[6%] top-[9%] h-[34%] w-[38%] rounded-3xl border border-slate-200 bg-white/70" />
      <div className="absolute right-[6%] top-[11%] h-[28%] w-[34%] rounded-3xl border border-slate-200 bg-white/70" />
      <div className="absolute bottom-[8%] left-[9%] h-[30%] w-[46%] rounded-3xl border border-slate-200 bg-white/70" />
      {/* congestion */}
      <div className="absolute bottom-[11%] right-[9%] h-[27%] w-[27%] rounded-3xl border border-primary/25 bg-primary/[0.06]">
        <span className="absolute left-2.5 top-1.5 text-[11px] font-bold uppercase tracking-wide text-primary/70">혼잡 구역</span>
      </div>

      {/* dispatch route (black) */}
      {emergency && emRobot && (
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line
            x1={emRobot.pos.x}
            y1={emRobot.pos.y}
            x2={emergency.targetX}
            y2={emergency.targetY}
            stroke="#1E1E1E"
            strokeWidth="0.7"
            strokeDasharray="2 1.5"
            strokeLinecap="round"
          >
            <animate attributeName="stroke-dashoffset" from="7" to="0" dur="0.8s" repeatCount="indefinite" />
          </line>
        </svg>
      )}

      {/* fixed markers */}
      {markers.map((m) => (
        <Pin key={m.id} x={m.x} y={m.y} label={m.label}>
          {m.kind === 'aed' && (
            <span className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 shadow-card">
              <HeartPulse className="h-4 w-4 text-primary" strokeWidth={2.2} />
              <span className="text-[11px] font-bold text-ink">AED</span>
            </span>
          )}
          {m.kind === 'cctv' && (
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-graytext shadow-card ring-1 ring-slate-200">
              <Camera className="h-4 w-4" strokeWidth={2} />
            </span>
          )}
          {m.kind === 'dock' && (
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blackcard text-white shadow-card">
              <Zap className="h-4 w-4" strokeWidth={2.4} />
            </span>
          )}
          {m.kind === 'sos' && (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-fab animate-pulseRing">
              <Siren className="h-5 w-5" strokeWidth={2.2} />
            </span>
          )}
        </Pin>
      ))}

      {/* robot markers */}
      {floorRobots.map((r) => {
        const selected = r.id === selectedId
        return (
          <button
            key={r.id}
            type="button"
            onClick={() => onSelectRobot?.(r)}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${r.pos.x}%`, top: `${r.pos.y}%` }}
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform ${robotColor[r.status]} ${
                r.status === 'On Dispatch' ? 'animate-pulseRing' : ''
              } ${selected ? 'scale-110 ring-2 ring-ink' : ''}`}
            >
              <Bot className="h-5 w-5" strokeWidth={1.9} />
            </span>
            <span className="mt-1 block rounded-md bg-white px-1.5 py-0.5 text-center text-[12px] font-bold text-ink shadow-card">
              {r.id}
            </span>
          </button>
        )
      })}

      {floorRobots.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-[15px] font-semibold text-graytext">
          {floor}에 배치된 로봇이 없습니다
        </div>
      )}
    </div>
  )
}

function Pin({ x, y, label, children }: { x: number; y: number; label: string; children: ReactNode }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }} title={label}>
      {children}
    </div>
  )
}
