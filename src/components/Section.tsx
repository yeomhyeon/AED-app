import type { LucideIcon } from 'lucide-react'

// 화면 메인 제목 (EN / 한글 병기)
export function PageTitle({ en, ko, right }: { en: string; ko: string; right?: React.ReactNode }) {
  return (
    <div className="page-pad mb-6 flex items-end justify-between">
      <div>
        <h1 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-ink">{en}</h1>
        <p className="mt-1 text-[15px] font-medium text-graytext">{ko}</p>
      </div>
      {right}
    </div>
  )
}

export function SectionHeader({
  title,
  action,
  onAction,
  icon: Icon,
  className = '',
}: {
  title: string
  action?: string
  onAction?: () => void
  icon?: LucideIcon
  className?: string
}) {
  return (
    <div className={`mb-4 flex items-center justify-between ${className}`}>
      <div className="flex items-center gap-2">
        {Icon && <Icon className="h-5 w-5 text-graytext" strokeWidth={2} />}
        <h2 className="text-[20px] font-bold tracking-tight text-ink">{title}</h2>
      </div>
      {action && (
        <button type="button" onClick={onAction} className="press text-[14px] font-bold text-primary">
          {action}
        </button>
      )}
    </div>
  )
}
