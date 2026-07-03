import { Activity, Battery, Bot, ClipboardCheck, ShieldCheck, TriangleAlert } from 'lucide-react'
import { robots } from '../data/robots'
import { alerts } from '../data/alerts'
import { useApp } from '../context/AppContext'
import { RobotCard } from '../components/RobotCard'
import { AlertCard } from '../components/AlertCard'
import { ProgressBar } from '../components/ProgressBar'
import { SectionHeader } from '../components/Section'
import type { Robot } from '../types'

export function Home({ onOpenRobot }: { onOpenRobot: (r: Robot) => void }) {
  const { navigate, emergencyActive, simulateEmergency } = useApp()

  const total = robots.length
  const active = robots.filter((r) => r.status !== 'Offline').length
  const aedReady = robots.filter((r) => r.aed === 'Ready').length

  return (
    <div>
      {/* Red hero */}
      <div className="relative bg-gradient-to-br from-primary to-primary-dark px-8 pb-16 pt-8 text-white sm:px-10 lg:px-12">
        <p className="text-[14px] font-semibold text-white/80">ResQ Manager · Emergency Robot Control</p>
        <h1 className="mt-2.5 text-[28px] font-extrabold leading-[1.1] tracking-tight sm:text-[30px]">
          안녕하세요, 안전 관리자님 👋
        </h1>
        <p className="mt-2 text-[15px] font-medium leading-relaxed text-white/85">오늘의 응급 대응 상태를 확인하세요.</p>

        <div className="mt-6 flex items-center gap-4 rounded-[24px] bg-white/12 p-5 backdrop-blur-sm ring-1 ring-white/15">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${emergencyActive ? 'bg-white text-primary animate-blink' : 'bg-white/20 text-white'}`}>
            {emergencyActive ? <TriangleAlert className="h-6 w-6" strokeWidth={2} /> : <ShieldCheck className="h-6 w-6" strokeWidth={2} />}
          </div>
          <div className="flex-1">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-white/70">응급 상황</p>
            <p className="mt-0.5 text-[19px] font-extrabold leading-tight">{emergencyActive ? '응급상황 발생' : '현재 응급상황 없음'}</p>
          </div>
          <button
            type="button"
            onClick={() => (emergencyActive ? navigate('emergency') : simulateEmergency())}
            className="press rounded-full bg-white px-5 py-2.5 text-[14px] font-bold text-primary"
          >
            {emergencyActive ? '확인' : '시뮬레이션'}
          </button>
        </div>
      </div>

      {/* Overlapping summary card (z-10 로 히어로 위에 표시) */}
      <div className="page-pad relative z-10 -mt-9">
        <div className="grid grid-cols-3 divide-x divide-slate-100 rounded-[30px] bg-white p-7 shadow-cardHover">
          <SummaryStat icon={Bot} label="출동 가능 로봇" value={`${active} / ${total}`} sub="출동 가능" onClick={() => navigate('robots')} />
          <SummaryStat icon={ShieldCheck} label="AED 준비 상태" value={`${aedReady} / ${total}`} sub="사용 가능" onClick={() => navigate('supplies')} />
          <SummaryStat icon={Activity} label="평균 도착 시간" value="1분 42초" sub="최근 30일" onClick={() => navigate('reports')} />
        </div>
      </div>

      {/* Robot status list */}
      <section className="page-pad mt-11">
        <SectionHeader title="Robot Status / 로봇 상태" action="전체 보기" onAction={() => navigate('robots')} icon={Bot} />
        <div className="grid gap-5 lg:grid-cols-2">
          {robots.slice(0, 4).map((r) => (
            <RobotCard key={r.id} robot={r} onClick={onOpenRobot} />
          ))}
        </div>
      </section>

      {/* Alerts + System check */}
      <div className="page-pad mt-11 grid gap-8 lg:grid-cols-2">
        <section>
          <SectionHeader title="Recent Alerts / 최근 알림" icon={Activity} />
          <div className="space-y-3.5">
            {alerts.slice(0, 4).map((a) => (
              <AlertCard key={a.id} alert={a} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="System Check / 시스템 점검" icon={ClipboardCheck} />
          <div className="card p-7">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[15px] font-bold text-ink">월간 점검 완료율</span>
              <span className="text-[20px] font-extrabold text-success">92%</span>
            </div>
            <ProgressBar value={92} tone="success" />
            <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
              <p className="text-[13px] font-bold text-graytext">배터리 현황</p>
              {robots.map((r) => (
                <div key={r.id} className="flex items-center gap-3">
                  <span className="w-11 text-[13px] font-bold text-ink">{r.id}</span>
                  <ProgressBar value={r.battery} className="flex-1" />
                  <span className="inline-flex w-14 items-center justify-end gap-1 text-[13px] font-bold text-ink">
                    <Battery className="h-4 w-4" strokeWidth={1.9} />
                    {r.battery}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

function SummaryStat({
  icon: Icon,
  label,
  value,
  sub,
  onClick,
}: {
  icon: typeof Bot
  label: string
  value: string
  sub: string
  onClick: () => void
}) {
  return (
    <button type="button" onClick={onClick} className="press flex flex-col items-center px-3 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Icon className="h-6 w-6" strokeWidth={2} />
      </span>
      <p className="mt-3.5 text-[13px] font-semibold text-graytext">{label}</p>
      <p className="mt-1.5 text-[30px] font-extrabold leading-none tracking-tight text-ink sm:text-[34px]">{value}</p>
      <p className="mt-2 text-[13px] font-medium text-graytext">{sub}</p>
    </button>
  )
}
