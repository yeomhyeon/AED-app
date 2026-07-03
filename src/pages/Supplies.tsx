import { useState } from 'react'
import { CheckCircle2, ClipboardCheck } from 'lucide-react'
import { supplies } from '../data/supplies'
import { SuppliesCard } from '../components/SuppliesCard'
import { PageTitle } from '../components/Section'

export function Supplies() {
  const [inspected, setInspected] = useState(false)
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const needsAttention = supplies.filter((s) => s.status !== 'Good').length

  return (
    <div>
      <PageTitle
        en="Supplies"
        ko="AED 소모품"
        right={
          <span
            className={`rounded-full px-4 py-2 text-[13px] font-bold ${
              needsAttention > 0 ? 'bg-primary-soft text-primary' : 'bg-success-soft text-success'
            }`}
          >
            {needsAttention > 0 ? `${needsAttention}개 항목 점검 필요` : '모든 소모품 정상'}
          </span>
        }
      />

      <div className="page-pad">
        {/* grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {supplies.map((s) => (
            <SuppliesCard key={s.id} supply={s} onCheck={(x) => setChecked((p) => new Set(p).add(x.id))} />
          ))}
        </div>

        {checked.size > 0 && (
          <p className="mt-4 text-center text-[13px] font-bold text-success">✓ 이번 세션에서 {checked.size}개 항목 점검 완료</p>
        )}

        {/* actions */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button className="press flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-[15px] font-bold text-white shadow-redGlow hover:bg-primary-dark">
            <ClipboardCheck className="h-5 w-5" /> 체크리스트 생성
          </button>
          <button
            type="button"
            onClick={() => setInspected(true)}
            className={`press flex items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-bold transition-colors ${
              inspected ? 'bg-success text-white' : 'bg-blackcard text-white hover:bg-darkgray'
            }`}
          >
            <CheckCircle2 className="h-5 w-5" />
            {inspected ? '월간 점검 완료됨' : '월간 점검 완료'}
          </button>
        </div>
      </div>
    </div>
  )
}
