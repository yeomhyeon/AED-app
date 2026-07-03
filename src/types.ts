// 공통 타입 정의 (mock 데이터 및 컴포넌트에서 공유)

export type RobotStatus =
  | 'Available'
  | 'Charging'
  | 'On Dispatch'
  | 'On Patrol'
  | 'Maintenance'
  | 'Offline'

export type AEDStatus = 'Ready' | 'Pad expires soon' | 'Not Ready'

export interface Robot {
  id: string
  status: RobotStatus
  floor: 'B1' | '1F' | '2F' | '3F'
  location: string
  battery: number
  aed: AEDStatus
  supplies: string
  lastCheck: string
  task: string
  eta?: string
  diagnostics: {
    motor: 'OK' | 'Warning' | 'Error'
    lidar: 'OK' | 'Warning' | 'Error'
    camera: 'OK' | 'Warning' | 'Error'
    speaker: 'OK' | 'Warning' | 'Error'
    display: 'OK' | 'Warning' | 'Error'
  }
  aedBattery: number
  aedPadExpiry: string
  cprGloveBattery: number
  lastMaintenance: string
  recentMissions: { date: string; type: string; result: string }[]
  pos: { x: number; y: number }
}

export type AlertLevel = 'info' | 'warning' | 'critical'

export interface AlertItem {
  id: string
  level: AlertLevel
  title: string
  time: string
}

export type SupplyStatus = 'Good' | 'Low stock' | 'Charge required' | 'Replace soon'

export interface Supply {
  id: string
  name: string
  icon: string
  quantity: string
  expiry?: string
  battery?: number
  status: SupplyStatus
  owner: string
}

export type ReportType = 'Emergency' | 'Drill' | 'False Alarm'
export type ReportResult = 'Completed' | 'Cancelled' | 'Assisted'

export interface DispatchRecord {
  id: string
  date: string
  type: ReportType
  location: string
  robot: string
  responseTime: string
  result: ReportResult
}

export interface MapMarker {
  id: string
  kind: 'robot' | 'aed' | 'cctv' | 'sos' | 'dock'
  label: string
  status?: RobotStatus
  x: number
  y: number
}
