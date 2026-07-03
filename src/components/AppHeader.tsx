import { Bell, ChevronDown, HeartPulse, Settings } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

export function AppHeader() {
  const { navigate, emergencyActive } = useApp()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })

  return (
    <header className="z-30 flex shrink-0 items-center justify-between border-b border-slate-100 bg-white/90 px-6 py-3.5 backdrop-blur-md sm:px-9 lg:px-11">
      {/* Brand */}
      <button type="button" onClick={() => navigate('home')} className="press flex items-center gap-3">
        <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-dark shadow-redGlow">
          <HeartPulse className="h-6 w-6 text-white" strokeWidth={2.2} />
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-primary ring-2 ring-white" />
          </span>
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[20px] font-extrabold tracking-tight text-ink sm:text-[22px]">ResQ Manager</span>
          <span className="block text-[12px] font-medium text-graytext">Emergency Robot Control</span>
        </span>
      </button>

      {/* Right chrome */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="hidden items-center gap-1.5 rounded-full bg-cardgray px-3.5 py-2 text-[13px] font-bold text-ink sm:flex"
        >
          <span className="h-2 w-2 rounded-full bg-success" />
          스타필드 센트럴몰
          <ChevronDown className="h-4 w-4 text-graytext" />
        </button>
        <span className="hidden text-[14px] font-bold tabular-nums text-ink sm:block">{time}</span>
        {emergencyActive && (
          <span className="flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-extrabold text-white animate-blink">
            LIVE
          </span>
        )}
        <button
          type="button"
          className="press relative flex h-10 w-10 items-center justify-center rounded-full bg-cardgray text-ink"
        >
          <Bell className="h-5 w-5" strokeWidth={1.9} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-white" />
        </button>
        <button
          type="button"
          onClick={() => navigate('settings')}
          className="press flex h-10 w-10 items-center justify-center rounded-full bg-cardgray text-ink"
        >
          <Settings className="h-5 w-5" strokeWidth={1.9} />
        </button>
      </div>
    </header>
  )
}
