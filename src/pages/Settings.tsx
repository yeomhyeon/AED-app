import { useState } from 'react'
import { Bell, Building2, Gauge, MapPinOff, Phone, ShieldCheck, Users, type LucideIcon } from 'lucide-react'
import { PageTitle } from '../components/Section'

export function Settings() {
  const [approval, setApproval] = useState<'auto' | 'manager'>('manager')
  const [connect119, setConnect119] = useState(true)
  const [notify, setNotify] = useState({ push: true, sms: true, drill: false })
  const [speed, setSpeed] = useState(3)

  return (
    <div>
      <PageTitle en="Settings" ko="설정" />

      <div className="page-pad grid gap-4 lg:grid-cols-2">
        <Group icon={Building2} title="시설 정보">
          <Field label="시설명" value="스타필드 센트럴몰" />
          <Field label="응급 연락처" value="+82 2-1234-5678" />
        </Group>

        <Group icon={Phone} title="응급 연결">
          <Toggle label="119 자동 연결" on={connect119} onClick={() => setConnect119((v) => !v)} />
        </Group>

        <Group icon={ShieldCheck} title="출동 승인 방식">
          <div className="grid grid-cols-2 gap-2.5">
            {(['auto', 'manager'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setApproval(m)}
                className={`press rounded-2xl px-3 py-3 text-[14px] font-bold transition-colors ${
                  approval === m ? 'bg-primary text-white' : 'bg-cardgray text-graytext'
                }`}
              >
                {m === 'auto' ? '자동 출동' : '관리자 승인'}
              </button>
            ))}
          </div>
        </Group>

        <Group icon={Gauge} title="로봇 속도 제한">
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={1}
              max={5}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-slate-200 accent-primary"
            />
            <span className="w-16 text-right text-[15px] font-extrabold text-ink">{speed} m/s</span>
          </div>
        </Group>

        <Group icon={MapPinOff} title="제한 구역">
          <div className="flex flex-wrap gap-2">
            {['B1 하역장', '3F 직원 전용', '옥상'].map((z) => (
              <span key={z} className="rounded-full bg-cardgray px-3.5 py-2 text-[13px] font-semibold text-ink">
                {z}
              </span>
            ))}
          </div>
        </Group>

        <Group icon={Bell} title="알림 설정">
          <Toggle label="푸시 알림" on={notify.push} onClick={() => setNotify((n) => ({ ...n, push: !n.push }))} />
          <Toggle label="SMS 알림" on={notify.sms} onClick={() => setNotify((n) => ({ ...n, sms: !n.sms }))} />
          <Toggle label="훈련 알림" on={notify.drill} onClick={() => setNotify((n) => ({ ...n, drill: !n.drill }))} />
        </Group>

        <Group icon={Users} title="담당자 연락처" className="lg:col-span-2">
          {[
            { name: '안전관리자', role: '주담당', phone: '010-1234-5678' },
            { name: '보안팀장', role: '부담당', phone: '010-2345-6789' },
          ].map((s) => (
            <div key={s.name} className="flex items-center justify-between py-1">
              <div>
                <p className="text-[15px] font-bold text-ink">{s.name}</p>
                <p className="text-[13px] font-medium text-graytext">{s.role}</p>
              </div>
              <span className="text-[15px] font-bold text-primary">{s.phone}</span>
            </div>
          ))}
        </Group>
      </div>

      <div className="page-pad mt-5">
        <button className="press w-full rounded-full bg-primary py-4 text-[16px] font-bold text-white shadow-redGlow hover:bg-primary-dark">
          설정 저장
        </button>
      </div>
    </div>
  )
}

function Group({ icon: Icon, title, className = '', children }: { icon: LucideIcon; title: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={`card p-5 ${className}`}>
      <div className="mb-3.5 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <h3 className="text-[17px] font-bold text-ink">{title}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-cardgray px-4 py-3">
      <p className="text-[12px] font-medium text-graytext">{label}</p>
      <p className="text-[15px] font-bold text-ink">{value}</p>
    </div>
  )
}

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center justify-between py-1">
      <span className="text-[15px] font-semibold text-ink">{label}</span>
      <span className={`relative h-7 w-12 rounded-full transition-colors ${on ? 'bg-primary' : 'bg-slate-300'}`}>
        <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
      </span>
    </button>
  )
}
