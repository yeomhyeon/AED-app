import type { LucideIcon } from 'lucide-react'

type Tone = 'primary' | 'emergency' | 'dark' | 'outline' | 'ghost'

const tones: Record<Tone, string> = {
  primary: 'bg-primary text-white hover:bg-primary-dark shadow-redGlow',
  emergency: 'bg-primary text-white hover:bg-primary-dark shadow-redGlow',
  dark: 'bg-blackcard text-white hover:bg-darkgray',
  outline: 'bg-white text-ink border border-slate-200 hover:bg-cardgray',
  ghost: 'bg-cardgray text-ink hover:bg-slate-200',
}

export function ActionButton({
  icon: Icon,
  label,
  tone = 'outline',
  onClick,
}: {
  icon: LucideIcon
  label: string
  tone?: Tone
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`press flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[15px] font-bold ${tones[tone]}`}
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
      {label}
    </button>
  )
}
