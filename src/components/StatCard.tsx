import type { LucideIcon } from 'lucide-react'

type Variant = 'light' | 'red' | 'dark'

const variants: Record<Variant, { wrap: string; sub: string; iconWrap: string; value: string }> = {
  light: {
    wrap: 'bg-white border border-slate-100 text-ink',
    sub: 'text-graytext',
    iconWrap: 'bg-primary-soft text-primary',
    value: 'text-ink',
  },
  red: {
    wrap: 'bg-gradient-to-br from-primary to-primary-dark text-white border-0',
    sub: 'text-white/80',
    iconWrap: 'bg-white/20 text-white',
    value: 'text-white',
  },
  dark: {
    wrap: 'bg-gradient-to-br from-blackcard to-darkgray text-white border-0',
    sub: 'text-white/60',
    iconWrap: 'bg-white/10 text-white',
    value: 'text-white',
  },
}

export function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  variant = 'light',
  onClick,
}: {
  icon: LucideIcon
  label: string
  value: string
  sub?: string
  variant?: Variant
  onClick?: () => void
}) {
  const v = variants[variant]
  return (
    <button
      type="button"
      onClick={onClick}
      className={`press group relative w-full overflow-hidden rounded-[26px] p-6 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-cardHover ${v.wrap}`}
    >
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${v.iconWrap}`}>
        <Icon className="h-6 w-6" strokeWidth={2} />
      </div>
      <p className={`text-[13px] font-semibold ${v.sub}`}>{label}</p>
      <p className={`mt-1.5 text-[32px] font-extrabold leading-none tracking-tight ${v.value}`}>{value}</p>
      {sub && <p className={`mt-2 text-[13px] font-medium ${v.sub}`}>{sub}</p>}
    </button>
  )
}
