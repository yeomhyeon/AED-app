import { useState } from 'react'
import { Camera, Gamepad2, Navigation, RotateCcw, Send } from 'lucide-react'
import { robots } from '../data/robots'
import { floors, type Floor } from '../data/map'
import { useApp } from '../context/AppContext'
import { IndoorMap } from '../components/IndoorMap'
import { RobotStatusBadge } from '../components/StatusBadge'
import { ActionButton } from '../components/ActionButtons'
import { ProgressBar } from '../components/ProgressBar'
import { PageTitle } from '../components/Section'
import type { Robot } from '../types'

const legend = [
  { color: 'bg-primary', label: '로봇' },
  { color: 'bg-blackcard', label: '출동 경로', square: true },
  { color: 'bg-primary', label: 'SOS', ring: true },
  { color: 'bg-white border border-slate-300', label: 'AED 스테이션' },
  { color: 'bg-slate-400', label: '충전 중' },
  { color: 'bg-blackcard', label: '충전 도크', square: true },
]

export function MapPage() {
  const { emergencyActive, emergency } = useApp()
  const [floor, setFloor] = useState<Floor>('2F')
  const [selected, setSelected] = useState<Robot | null>(robots.find((r) => r.floor === '2F') ?? null)

  const emRoute =
    emergencyActive && floor === '2F' ? { robotId: emergency.robot, targetX: 66, targetY: 62 } : null

  return (
    <div>
      <PageTitle en="Live Map" ko="실시간 지도" />

      {/* Floor selector */}
      <div className="page-pad mb-4 flex items-center gap-2.5">
        {floors.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFloor(f)
              setSelected(robots.find((r) => r.floor === f) ?? null)
            }}
            className={`press h-[42px] flex-1 rounded-full text-[15px] font-extrabold transition-colors ${
              floor === f ? 'bg-primary text-white shadow-redGlow' : 'border border-slate-200 bg-white text-graytext'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="page-pad grid gap-5 lg:grid-cols-3">
        {/* Map */}
        <div className="lg:col-span-2">
          <div className="h-[320px] sm:h-[380px] lg:h-[440px]">
            <IndoorMap floor={floor} robots={robots} selectedId={selected?.id} onSelectRobot={setSelected} emergency={emRoute} />
          </div>

          {/* Legend */}
          <div className="mt-4 card p-4">
            <div className="grid grid-cols-3 gap-y-3">
              {legend.map((l) => (
                <div key={l.label} className="flex items-center gap-2">
                  <span className={`h-3.5 w-3.5 ${l.square ? 'rounded-[3px]' : 'rounded-full'} ${l.color} ${l.ring ? 'ring-2 ring-primary/25' : ''}`} />
                  <span className="text-[13px] font-semibold text-ink">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected robot panel */}
        {selected && (
          <div className="card animate-fadeIn h-fit p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[20px] font-extrabold tracking-tight text-ink">Robot {selected.id}</p>
                <p className="text-[13px] font-medium text-graytext">{selected.location}</p>
              </div>
              <RobotStatusBadge status={selected.status} />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <Metric label="배터리" value={`${selected.battery}%`}>
                <ProgressBar value={selected.battery} className="mt-2" />
              </Metric>
              <Metric label="AED" value={selected.aed === 'Ready' ? '준비 완료' : '점검'} valueClass={selected.aed === 'Ready' ? 'text-success' : 'text-primary'} />
              <Metric label="도착 예정" value={emRoute && selected.id === emergency.robot ? emergency.eta : '—'} />
            </div>

            <p className="mt-3.5 rounded-[18px] bg-cardgray px-4 py-3 text-[14px] font-medium text-ink">
              임무 · {selected.task}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <ActionButton icon={Send} label="즉시 출동" tone="emergency" />
              <ActionButton icon={RotateCcw} label="복귀" tone="dark" />
              <ActionButton icon={Camera} label="카메라 보기" tone="outline" />
              <ActionButton icon={Gamepad2} label="수동 제어" tone="outline" />
            </div>
            <button className="press mt-2.5 flex w-full items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary-soft py-3 text-[15px] font-bold text-primary">
              <Navigation className="h-[18px] w-[18px]" /> 이동 경로 보기
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function Metric({
  label,
  value,
  valueClass = 'text-ink',
  children,
}: {
  label: string
  value: string
  valueClass?: string
  children?: React.ReactNode
}) {
  return (
    <div className="rounded-2xl bg-cardgray p-3">
      <p className="text-[11px] font-semibold uppercase text-graytext">{label}</p>
      <p className={`mt-0.5 text-[18px] font-extrabold ${valueClass}`}>{value}</p>
      {children}
    </div>
  )
}
