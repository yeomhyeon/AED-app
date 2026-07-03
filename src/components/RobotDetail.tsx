import { Battery, HeartPulse, MapPin } from 'lucide-react'
import type { Robot } from '../types'
import { RobotStatusBadge } from './StatusBadge'
import { ProgressBar } from './ProgressBar'
import { aedStatusKo, diagKo } from '../labels'

const diagTone: Record<string, string> = {
  OK: 'text-success',
  Warning: 'text-warning',
  Error: 'text-primary',
}

export function RobotDetail({ robot }: { robot: Robot }) {
  const diag = [
    ['모터', robot.diagnostics.motor],
    ['라이다', robot.diagnostics.lidar],
    ['카메라', robot.diagnostics.camera],
    ['스피커', robot.diagnostics.speaker],
    ['디스플레이', robot.diagnostics.display],
  ] as const

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[14px] font-medium text-graytext">
          <MapPin className="h-4 w-4" strokeWidth={1.9} />
          {robot.location}
        </div>
        <RobotStatusBadge status={robot.status} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-cardgray p-4">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-graytext">
            <Battery className="h-4 w-4" /> 배터리
          </p>
          <p className="mt-1 text-[26px] font-extrabold leading-none text-ink">{robot.battery}%</p>
          <ProgressBar value={robot.battery} className="mt-2" />
        </div>
        <div className="rounded-2xl bg-cardgray p-4">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-graytext">
            <HeartPulse className="h-4 w-4" /> AED
          </p>
          <p className={`mt-1 text-[18px] font-extrabold ${robot.aed === 'Ready' ? 'text-success' : 'text-primary'}`}>
            {aedStatusKo[robot.aed]}
          </p>
          <p className="mt-1 text-[13px] font-medium text-graytext">패드 만료 {robot.aedPadExpiry}</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-[13px] font-bold text-graytext">시스템 진단</p>
        <div className="grid grid-cols-5 gap-2">
          {diag.map(([label, val]) => (
            <div key={label} className="rounded-xl bg-cardgray py-2.5 text-center">
              <p className={`text-[13px] font-extrabold ${diagTone[val]}`}>{diagKo[val]}</p>
              <p className="mt-0.5 text-[11px] font-medium text-graytext">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Row label="AED 배터리" value={`${robot.aedBattery}%`} />
        <Row label="CPR 글러브" value={`${robot.cprGloveBattery}%`} />
        <Row label="현재 임무" value={robot.task} />
        <Row label="최근 점검일" value={robot.lastMaintenance} />
      </div>

      <div>
        <p className="mb-2 text-[13px] font-bold text-graytext">최근 출동 이력</p>
        {robot.recentMissions.length === 0 ? (
          <p className="rounded-xl bg-cardgray p-3 text-[14px] text-graytext">최근 출동 이력이 없습니다</p>
        ) : (
          <div className="space-y-2">
            {robot.recentMissions.map((m, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-cardgray px-3.5 py-2.5 text-[14px]">
                <span className="font-bold text-ink">{m.type}</span>
                <span className="text-graytext">{m.date}</span>
                <span className="font-bold text-success">{m.result}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-cardgray px-3.5 py-2.5">
      <p className="text-[12px] font-medium text-graytext">{label}</p>
      <p className="text-[15px] font-bold text-ink">{value}</p>
    </div>
  )
}
