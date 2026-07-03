import {
  Battery,
  Camera,
  Check,
  HeartPulse,
  MapPin,
  Megaphone,
  PhoneCall,
  Send,
  ShieldCheck,
  Siren,
  TriangleAlert,
  Unlock,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useApp, DISPATCH_STAGES } from '../context/AppContext'
import { robots } from '../data/robots'
import { dispatches } from '../data/reports'
import { reportTypeKo } from '../labels'
import { PageTitle } from '../components/Section'

export function Emergency() {
  const { emergencyActive, emergency, stage, simulateEmergency, dispatchNow, returnToNormal } = useApp()

  if (!emergencyActive) return <IdleState onSimulate={simulateEmergency} />

  const robot = robots.find((r) => r.id === emergency.robot)
  const dispatched = stage >= 0
  const arrived = stage >= 3
  const cpr = stage >= 4

  return (
    <div className="-mb-8 -mt-5 min-h-full bg-gradient-to-b from-primary to-primary-dark px-6 pb-10 pt-7 text-white sm:-mt-7 sm:px-9 lg:px-11">
      <div className="mx-auto max-w-[900px]">
        {/* Alert */}
        <div className="animate-emergencyIn rounded-4xl bg-blackcard p-6 shadow-cardHover ring-1 ring-white/10 sm:p-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-[12px] font-extrabold tracking-wide text-white animate-pulseRing">
            <TriangleAlert className="h-4 w-4" /> 응급 알림
          </span>
          <h1 className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[32px]">심정지 의심 상황</h1>
          <p className="mt-2 text-[15px] font-medium text-white/70">심정지 의심 상황이 감지되었습니다.</p>

          <div className="mt-6 grid grid-cols-2 gap-3.5">
            <Info icon={MapPin} label="위치" value={emergency.location} />
            <Info icon={Camera} label="감지 장치" value={emergency.detectedBy} />
            <Info icon={Send} label="가장 가까운 로봇" value={emergency.robot} accent />
            <div className="rounded-[20px] bg-white/[0.06] p-5">
              <p className="text-[12px] font-semibold text-white/50">예상 도착 시간</p>
              <p className="mt-1 text-[38px] font-extrabold leading-none text-primary">{emergency.eta}</p>
            </div>
          </div>

          <div className="mt-3.5 rounded-[20px] bg-white/[0.06] p-5">
            <div className="flex items-center justify-between text-[13px] font-semibold text-white/70">
              <span>신뢰도</span>
              <span className="text-white">{emergency.confidence}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-primary" style={{ width: `${emergency.confidence}%` }} />
            </div>
          </div>
        </div>

        {/* Primary action / stage tracker */}
        {!dispatched ? (
          <button
            type="button"
            onClick={dispatchNow}
            className="press mt-5 flex h-[64px] w-full items-center justify-center gap-2.5 rounded-full bg-white text-[19px] font-extrabold text-primary shadow-fab animate-pulseRing"
          >
            <Send className="h-6 w-6" strokeWidth={2.4} /> 즉시 출동
          </button>
        ) : (
          <StageTracker stage={stage} />
        )}

        {/* Live grid: transit / on-scene / CPR */}
        {dispatched && !arrived && robot && (
          <div className="mt-5 animate-fadeIn rounded-4xl bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-[16px] font-extrabold">{robot.id} 현장으로 이동 중</p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <Mini icon={MapPin} label="위치" value={robot.location} />
              <Mini icon={Battery} label="배터리" value={`${robot.battery}%`} />
              <Mini icon={HeartPulse} label="AED" value="준비 완료" />
            </div>
            <p className="mt-3 rounded-2xl bg-black/25 px-4 py-3 text-[14px] font-medium text-white/90">
              경로를 확보하세요 — 로봇이 현장으로 접근 중입니다. 주변인 CPR 안내가 대기 중입니다.
            </p>
          </div>
        )}

        {arrived && (
          <div className="mt-5 grid animate-emergencyIn gap-3 sm:grid-cols-2">
            <div className="rounded-4xl bg-blackcard p-5 ring-1 ring-success/30">
              <p className="flex items-center gap-2 text-[15px] font-extrabold text-success">
                <ShieldCheck className="h-5 w-5" /> 로봇이 현장에 도착했습니다
              </p>
              <div className="mt-3 space-y-2">
                {[
                  { icon: Unlock, t: 'AED 보관함 잠금 해제' },
                  { icon: HeartPulse, t: 'CPR 안내 시작' },
                  { icon: Megaphone, t: '음성 안내 작동 중' },
                  { icon: Check, t: '응급 키트 사용 가능' },
                ].map((x) => (
                  <div key={x.t} className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-[14px] font-semibold text-white">
                    <x.icon className="h-4 w-4 text-success" /> {x.t}
                  </div>
                ))}
              </div>
            </div>

            {cpr && (
              <div>
                <p className="mb-2.5 flex items-center gap-2 text-[15px] font-extrabold text-white">
                  <HeartPulse className="h-5 w-5 animate-blink" /> CPR 보조장갑 · 실시간 데이터
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  <CprCard label="압박 속도" value="양호" tone="good" />
                  <CprCard label="압박 깊이" value="부족" tone="bad" />
                  <CprCard label="중단 시간" value="5초" tone="warn" />
                </div>
                <p className="mt-2.5 rounded-[18px] bg-white px-4 py-3.5 text-[15px] font-bold text-primary">
                  피드백 · 더 깊게 눌러주세요
                </p>
              </div>
            )}
          </div>
        )}

        {/* Secondary actions */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <SecBtn icon={Camera} label="CCTV 확인" />
          <SecBtn icon={Users} label="직원 호출" />
          <SecBtn icon={PhoneCall} label="119 연결" solid />
          <SecBtn icon={X} label="알림 취소" onClick={returnToNormal} />
        </div>

        <button
          type="button"
          onClick={returnToNormal}
          className="press mt-3 w-full rounded-full border border-white/25 py-3.5 text-[15px] font-bold text-white/90 hover:bg-white/10"
        >
          정상 모드로 전환
        </button>
      </div>
    </div>
  )
}

/* ---------- Idle ---------- */
function IdleState({ onSimulate }: { onSimulate: () => void }) {
  const drills = dispatches.filter((d) => d.type === 'Drill' || d.type === 'False Alarm').slice(0, 3)
  return (
    <div>
      <PageTitle en="Emergency" ko="응급 출동" />
      <div className="page-pad">
        <div className="mx-auto flex max-w-[720px] flex-col items-center rounded-4xl bg-white p-10 text-center shadow-card">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-success-soft text-success">
            <ShieldCheck className="h-9 w-9" strokeWidth={2} />
          </div>
          <h1 className="mt-4 text-[24px] font-extrabold text-ink">현재 응급상황 없음</h1>
          <p className="mt-1.5 text-[15px] font-medium text-graytext">전 구역 모니터링 중 · 로봇 4대 대기 중</p>

          <button
            type="button"
            onClick={onSimulate}
            className="press mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-br from-primary to-primary-dark py-4 text-[17px] font-extrabold text-white shadow-fab"
          >
            <Siren className="h-6 w-6" /> 응급상황 시뮬레이션
          </button>
          <button className="press mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-blackcard py-3.5 text-[15px] font-bold text-white">
            <Send className="h-[18px] w-[18px]" /> 수동 출동
          </button>
        </div>

        <section className="mx-auto mt-8 max-w-[720px]">
          <h2 className="mb-3 text-[20px] font-bold tracking-tight text-ink">최근 훈련 기록</h2>
          <div className="space-y-3">
            {drills.map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-2.5xl border border-slate-100 bg-white p-4 shadow-card">
                <div>
                  <p className="text-[16px] font-bold text-ink">{d.location}</p>
                  <p className="text-[13px] font-medium text-graytext">{d.date} · {d.robot}</p>
                </div>
                <div className="text-right">
                  <p className="text-[16px] font-extrabold text-primary">{d.responseTime}</p>
                  <p className="text-[12px] font-semibold text-graytext">{reportTypeKo[d.type]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

/* ---------- Stage tracker ---------- */
function StageTracker({ stage }: { stage: number }) {
  return (
    <div className="mt-5 animate-fadeIn rounded-4xl bg-white/10 p-5 backdrop-blur-sm">
      <p className="mb-4 text-[16px] font-extrabold text-white">출동 진행 상황</p>
      <div className="space-y-0">
        {DISPATCH_STAGES.map((label, i) => {
          const done = i < stage
          const current = i === stage
          return (
            <div key={label} className="flex items-center gap-3.5">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-bold transition-colors ${
                    done ? 'bg-success text-white' : current ? 'bg-white text-primary animate-pulseRing' : 'bg-white/20 text-white/60'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                {i < DISPATCH_STAGES.length - 1 && <span className={`my-0.5 h-5 w-0.5 ${done ? 'bg-success' : 'bg-white/20'}`} />}
              </div>
              <p className={`text-[15px] font-bold ${done ? 'text-white/70' : current ? 'text-white' : 'text-white/45'}`}>
                {label}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- pieces ---------- */
function Info({ icon: Icon, label, value, accent }: { icon: LucideIcon; label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] p-4">
      <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase text-white/50">
        <Icon className="h-4 w-4" /> {label}
      </p>
      <p className={`mt-0.5 text-[18px] font-extrabold ${accent ? 'text-primary' : 'text-white'}`}>{value}</p>
    </div>
  )
}

function Mini({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-black/25 p-3 text-center">
      <Icon className="mx-auto h-4 w-4 text-white/70" />
      <p className="mt-1 text-[15px] font-extrabold text-white">{value}</p>
      <p className="text-[11px] font-medium text-white/60">{label}</p>
    </div>
  )
}

function CprCard({ label, value, tone }: { label: string; value: string; tone: 'good' | 'bad' | 'warn' }) {
  const toneClass = { good: 'text-success', bad: 'text-primary', warn: 'text-warning' }
  return (
    <div className="flex min-h-[92px] flex-col justify-between rounded-2xl bg-blackcard p-3.5">
      <p className="text-[11px] font-semibold uppercase text-white/50">{label}</p>
      <p className={`text-[17px] font-extrabold ${toneClass[tone]}`}>{value}</p>
    </div>
  )
}

function SecBtn({ icon: Icon, label, solid, onClick }: { icon: LucideIcon; label: string; solid?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`press flex items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-bold ${
        solid ? 'bg-blackcard text-white' : 'bg-white/15 text-white backdrop-blur-sm hover:bg-white/25'
      }`}
    >
      <Icon className="h-[18px] w-[18px]" /> {label}
    </button>
  )
}
