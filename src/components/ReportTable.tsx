import { FileText } from 'lucide-react'
import type { DispatchRecord, ReportResult, ReportType } from '../types'
import { StatusBadge, type Tone } from './StatusBadge'
import { reportResultKo, reportTypeKo } from '../labels'

const typeTone: Record<ReportType, Tone> = {
  Emergency: 'emergency',
  Drill: 'neutral',
  'False Alarm': 'dark',
}

const resultTone: Record<ReportResult, Tone> = {
  Completed: 'success',
  Cancelled: 'neutral',
  Assisted: 'primary',
}

export function ReportTable({ rows }: { rows: DispatchRecord[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {rows.map((r) => (
        <div
          key={r.id}
          className="flex items-center gap-4 rounded-[22px] border border-slate-100 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <StatusBadge label={reportTypeKo[r.type]} tone={typeTone[r.type]} dot={false} />
              <span className="text-[12px] font-semibold text-graytext">{r.date}</span>
            </div>
            <p className="mt-2 truncate text-[16px] font-bold text-ink">{r.location}</p>
            <p className="text-[13px] font-medium text-graytext">
              {r.robot} · {r.responseTime}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge label={reportResultKo[r.result]} tone={resultTone[r.result]} />
            <button
              type="button"
              className="press inline-flex items-center gap-1 text-[13px] font-bold text-primary hover:text-primary-dark"
            >
              <FileText className="h-4 w-4" /> 리포트
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
