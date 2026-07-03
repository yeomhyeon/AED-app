import { X } from 'lucide-react'
import type { ReactNode } from 'react'

export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  if (!open) return null
  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center sm:items-center sm:p-8">
      <div className="absolute inset-0 animate-fadeIn bg-blackcard/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 flex max-h-[88%] w-full animate-slideUp flex-col overflow-hidden rounded-t-4xl bg-white shadow-cardHover sm:max-h-[86%] sm:max-w-[560px] sm:rounded-4xl">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-6 py-5">
          <h3 className="text-[22px] font-extrabold tracking-tight text-ink">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="press flex h-9 w-9 items-center justify-center rounded-full bg-cardgray text-graytext hover:bg-slate-200"
          >
            <X className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>
        <div className="app-scroll flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="shrink-0 border-t border-slate-100 bg-cardgray px-6 py-4">{footer}</div>}
      </div>
    </div>
  )
}
