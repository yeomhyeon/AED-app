import { Bot, ClipboardList, Home, Map, Package, Siren, type LucideIcon } from 'lucide-react'
import { useApp, type PageKey } from '../context/AppContext'

type Tab = { key: PageKey; label: string; icon: LucideIcon }

// 메뉴 순서: Home, Map, [Emergency], Robots, Supplies, Reports
const leftTabs: Tab[] = [
  { key: 'home', label: 'Home', icon: Home },
  { key: 'map', label: 'Map', icon: Map },
]
const rightTabs: Tab[] = [
  { key: 'robots', label: 'Robots', icon: Bot },
  { key: 'supplies', label: 'Supplies', icon: Package },
  { key: 'reports', label: 'Reports', icon: ClipboardList },
]

export function BottomTabBar() {
  const { page, navigate, emergencyActive } = useApp()

  return (
    <nav className="relative z-30 shrink-0 px-4 pb-4 pt-1 sm:px-6">
      <div className="mx-auto flex h-[80px] max-w-[760px] items-center justify-between rounded-[32px] bg-white px-4 shadow-[0_-2px_18px_rgba(21,32,43,0.08),0_12px_30px_rgba(21,32,43,0.06)] ring-1 ring-slate-100 sm:px-8">
        <div className="flex flex-1 justify-around">
          {leftTabs.map((t) => (
            <TabButton key={t.key} tab={t} active={page === t.key} onClick={() => navigate(t.key)} />
          ))}
        </div>

        {/* 중앙 Emergency 버튼 (다른 탭보다 위로 떠 있음) */}
        <div className="relative -mt-10 px-3">
          <button
            type="button"
            onClick={() => navigate('emergency')}
            className={`press flex h-[68px] w-[68px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-white shadow-fab ring-[6px] ring-white transition-colors hover:from-primary-dark ${
              emergencyActive ? 'animate-pulseRing' : ''
            }`}
          >
            <Siren className="h-8 w-8" strokeWidth={2} />
            <span className="mt-0.5 text-[10px] font-extrabold tracking-wide">긴급</span>
          </button>
        </div>

        <div className="flex flex-1 justify-around">
          {rightTabs.map((t) => (
            <TabButton key={t.key} tab={t} active={page === t.key} onClick={() => navigate(t.key)} />
          ))}
        </div>
      </div>
    </nav>
  )
}

function TabButton({ tab, active, onClick }: { tab: Tab; active: boolean; onClick: () => void }) {
  const Icon = tab.icon
  return (
    <button
      type="button"
      onClick={onClick}
      className={`press flex w-16 flex-col items-center gap-1.5 py-1 ${active ? 'text-primary' : 'text-graytext'}`}
    >
      <Icon className="h-[25px] w-[25px]" strokeWidth={active ? 2.2 : 1.9} />
      <span className={`text-[11px] font-semibold ${active ? 'text-primary' : 'text-graytext'}`}>{tab.label}</span>
    </button>
  )
}
