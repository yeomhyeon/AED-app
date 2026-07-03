import { useState } from 'react'
import { robots } from '../data/robots'
import { RobotCard } from '../components/RobotCard'
import { PageTitle } from '../components/Section'
import type { Robot, RobotStatus } from '../types'

const filters: { key: string; label: string; match: (s: RobotStatus) => boolean }[] = [
  { key: 'all', label: '전체', match: () => true },
  { key: 'ready', label: '출동 가능', match: (s) => s === 'Available' || s === 'On Patrol' },
  { key: 'dispatch', label: '출동 중', match: (s) => s === 'On Dispatch' },
  { key: 'maint', label: '점검 필요', match: (s) => s === 'Maintenance' || s === 'Offline' },
  { key: 'charging', label: '충전 중', match: (s) => s === 'Charging' },
]

export function Robots({ selected, onSelect }: { selected: Robot | null; onSelect: (r: Robot | null) => void }) {
  const [active, setActive] = useState('all')
  const match = filters.find((f) => f.key === active)!.match
  const list = robots.filter((r) => match(r.status))

  return (
    <div>
      <PageTitle en="Robots" ko="로봇 관리" />

      {/* filter pills */}
      <div className="app-scroll page-pad mb-4 flex gap-2.5 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setActive(f.key)}
            className={`press h-[40px] shrink-0 rounded-full px-5 text-[14px] font-bold transition-colors ${
              active === f.key ? 'bg-primary text-white shadow-redGlow' : 'border border-slate-200 bg-white text-graytext'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="page-pad grid gap-4 md:grid-cols-2">
        {list.map((r) => (
          <RobotCard key={r.id} robot={r} onClick={onSelect} />
        ))}
        {list.length === 0 && (
          <p className="rounded-2xl bg-white p-8 text-center text-[15px] font-medium text-graytext md:col-span-2">
            해당 상태의 로봇이 없습니다
          </p>
        )}
      </div>
    </div>
  )
}
