import { useState } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import { AppHeader } from './components/AppHeader'
import { BottomTabBar } from './components/BottomTabBar'
import { Sheet } from './components/Sheet'
import { RobotDetail } from './components/RobotDetail'
import { ActionButton } from './components/ActionButtons'
import { Home } from './pages/Home'
import { MapPage } from './pages/MapPage'
import { Emergency } from './pages/Emergency'
import { Robots } from './pages/Robots'
import { Supplies } from './pages/Supplies'
import { Reports } from './pages/Reports'
import { Settings } from './pages/Settings'
import { Camera, Lock, Navigation, RotateCcw, Send, Unlock, Wrench } from 'lucide-react'
import type { Robot } from './types'

function Screen() {
  const { page } = useApp()
  const [homeRobot, setHomeRobot] = useState<Robot | null>(null)
  const [listRobot, setListRobot] = useState<Robot | null>(null)

  return (
    <>
      <main className="app-scroll flex-1 overflow-y-auto bg-canvas">
        <div key={page} className="animate-pageIn pb-8 pt-5 sm:pt-6">
          {page === 'home' && <Home onOpenRobot={setHomeRobot} />}
          {page === 'map' && <MapPage />}
          {page === 'emergency' && <Emergency />}
          {page === 'robots' && <Robots selected={listRobot} onSelect={setListRobot} />}
          {page === 'supplies' && <Supplies />}
          {page === 'reports' && <Reports />}
          {page === 'settings' && <Settings />}
        </div>
      </main>

      {/* Home 로봇 상세 시트 */}
      <Sheet
        open={!!homeRobot}
        onClose={() => setHomeRobot(null)}
        title={homeRobot ? `Robot ${homeRobot.id}` : ''}
        footer={
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            <ActionButton icon={Send} label="즉시 출동" tone="emergency" />
            <ActionButton icon={RotateCcw} label="복귀" tone="dark" />
            <ActionButton icon={Wrench} label="자가 점검" tone="outline" />
            <ActionButton icon={Camera} label="카메라 보기" tone="outline" />
            <ActionButton icon={Unlock} label="AED 보관함 열기" tone="outline" />
            <ActionButton icon={Lock} label="AED 보관함 잠금" tone="outline" />
          </div>
        }
      >
        {homeRobot && <RobotDetail robot={homeRobot} />}
      </Sheet>

      {/* Robots 페이지 상세 시트 */}
      <Sheet
        open={!!listRobot}
        onClose={() => setListRobot(null)}
        title={listRobot ? `Robot ${listRobot.id}` : ''}
        footer={
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            <ActionButton icon={Send} label="즉시 출동" tone="emergency" />
            <ActionButton icon={RotateCcw} label="복귀" tone="dark" />
            <ActionButton icon={Wrench} label="자가 점검" tone="outline" />
            <ActionButton icon={Camera} label="카메라 보기" tone="outline" />
            <ActionButton icon={Unlock} label="AED 보관함 열기" tone="outline" />
            <ActionButton icon={Lock} label="AED 보관함 잠금" tone="outline" />
            <div className="col-span-2 sm:col-span-3">
              <ActionButton icon={Navigation} label="이동 경로 보기" tone="outline" />
            </div>
          </div>
        }
      >
        {listRobot && <RobotDetail robot={listRobot} />}
      </Sheet>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <div className="flex min-h-screen justify-center lg:p-6">
        {/* iPad 태블릿 앱 프레임 */}
        <div className="relative mx-auto flex h-screen w-full max-w-[1200px] flex-col overflow-hidden bg-canvas shadow-cardHover lg:h-[calc(100vh-3rem)] lg:rounded-4xl lg:ring-1 lg:ring-black/5">
          <AppHeader />
          <Screen />
          <BottomTabBar />
        </div>
      </div>
    </AppProvider>
  )
}
