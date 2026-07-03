import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type PageKey = 'home' | 'map' | 'emergency' | 'robots' | 'supplies' | 'reports' | 'settings'

export const DISPATCH_STAGES = [
  '응급상황 감지',
  '로봇 배정',
  'AED 이동 중',
  '현장 도착',
  'CPR 안내 시작',
  '구조팀 도착',
] as const

interface EmergencyInfo {
  condition: string
  location: string
  detectedBy: string
  robot: string
  eta: string
  confidence: number
}

interface AppState {
  page: PageKey
  navigate: (p: PageKey) => void
  emergencyActive: boolean
  emergency: EmergencyInfo
  stage: number // -1 = not dispatched yet, 0..5 progressing
  simulateEmergency: () => void
  dispatchNow: () => void
  returnToNormal: () => void
}

const defaultEmergency: EmergencyInfo = {
  condition: '심정지 의심 상황',
  location: '2F 푸드코트 C구역',
  detectedBy: 'CCTV-204',
  robot: 'R-04',
  eta: '1분 18초',
  confidence: 87,
}

const Ctx = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageKey>('home')
  const [emergencyActive, setEmergencyActive] = useState(false)
  const [stage, setStage] = useState(-1)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const navigate = useCallback((p: PageKey) => setPage(p), [])

  const clearTimer = () => {
    if (timer.current) {
      clearInterval(timer.current)
      timer.current = null
    }
  }

  const simulateEmergency = useCallback(() => {
    clearTimer()
    setEmergencyActive(true)
    setStage(-1)
    setPage('emergency')
  }, [])

  const dispatchNow = useCallback(() => {
    clearTimer()
    setStage(0)
    timer.current = setInterval(() => {
      setStage((s) => {
        if (s >= DISPATCH_STAGES.length - 1) {
          clearTimer()
          return s
        }
        return s + 1
      })
    }, 1600)
  }, [])

  const returnToNormal = useCallback(() => {
    clearTimer()
    setEmergencyActive(false)
    setStage(-1)
  }, [])

  const value = useMemo<AppState>(
    () => ({
      page,
      navigate,
      emergencyActive,
      emergency: defaultEmergency,
      stage,
      simulateEmergency,
      dispatchNow,
      returnToNormal,
    }),
    [page, navigate, emergencyActive, stage, simulateEmergency, dispatchNow, returnToNormal],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
