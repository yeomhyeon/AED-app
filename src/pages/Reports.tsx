import { Clock, Send, TriangleAlert, Wrench } from 'lucide-react'
import { dispatches, inspectionLog, monthlyDispatches } from '../data/reports'
import { StatCard } from '../components/StatCard'
import { ReportTable } from '../components/ReportTable'
import { PageTitle, SectionHeader } from '../components/Section'

export function Reports() {
  const max = Math.max(...monthlyDispatches.map((m) => m.count))

  return (
    <div>
      <PageTitle en="Reports" ko="출동 기록" />

      <div className="page-pad space-y-10">
        {/* stats */}
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          <StatCard icon={Send} variant="red" label="총 출동 횟수" value="37" sub="최근 6개월" />
          <StatCard icon={Clock} variant="light" label="평균 도착 시간" value="1분 42초" sub="Average arrival" />
          <StatCard icon={Wrench} variant="light" label="월간 점검" value="12 / 12" sub="이번 달 완료" />
          <StatCard icon={TriangleAlert} variant="dark" label="점검 이슈" value="1건" sub="R-03 라이다" />
        </div>

        {/* bar chart */}
        <section className="card p-5 sm:p-6">
          <h3 className="mb-5 text-[18px] font-bold text-ink">월별 출동 수</h3>
          <div className="flex h-44 items-stretch justify-between gap-3">
            {monthlyDispatches.map((m, i) => (
              <div key={m.month} className="flex h-full flex-1 flex-col items-center gap-2">
                <span className="text-[13px] font-bold text-ink">{m.count}</span>
                <div className="flex w-full flex-1 items-end justify-center">
                  <div
                    className={`w-full max-w-[34px] rounded-t-xl transition-all duration-500 ${
                      i === monthlyDispatches.length - 1 ? 'bg-primary' : 'bg-blackcard'
                    }`}
                    style={{ height: `${(m.count / max) * 100}%` }}
                  />
                </div>
                <span className="text-[12px] font-semibold text-graytext">{m.month}</span>
              </div>
            ))}
          </div>
        </section>

        {/* dispatch records */}
        <section>
          <SectionHeader title="출동 기록 · Dispatch Records" />
          <ReportTable rows={dispatches} />
        </section>

        {/* inspection log */}
        <section>
          <SectionHeader title="점검 기록 · Inspection Log" />
          <div className="card divide-y divide-slate-100">
            {inspectionLog.map((it) => (
              <div key={it.id} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-success" />
                  <div>
                    <p className="text-[15px] font-bold text-ink">{it.title}</p>
                    <p className="text-[13px] font-medium text-graytext">{it.target}</p>
                  </div>
                </div>
                <span className="text-[13px] font-semibold text-graytext">{it.date}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
