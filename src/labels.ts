// 화면 표시용 라벨 맵 (로직 키는 영어 값 그대로 유지, 표시는 모두 한국어)
import type { AEDStatus, ReportResult, ReportType, RobotStatus, SupplyStatus } from './types'
import type { PageKey } from './context/AppContext'

export const robotStatusKo: Record<RobotStatus, string> = {
  Available: '출동 가능',
  'On Patrol': '순찰 중',
  Charging: '충전 중',
  'On Dispatch': '출동 중',
  Maintenance: '점검 필요',
  Offline: '오프라인',
}

export const aedStatusKo: Record<AEDStatus, string> = {
  Ready: 'AED 준비 완료',
  'Pad expires soon': '패드 교체 예정',
  'Not Ready': 'AED 미준비',
}

export const supplyStatusKo: Record<SupplyStatus, string> = {
  Good: '정상',
  'Low stock': '재고 부족',
  'Charge required': '충전 필요',
  'Replace soon': '교체 예정',
}

export const reportTypeKo: Record<ReportType, string> = {
  Emergency: '응급상황',
  Drill: '모의훈련',
  'False Alarm': '오경보',
}

export const reportResultKo: Record<ReportResult, string> = {
  Completed: '완료',
  Cancelled: '취소됨',
  Assisted: '처치 지원',
}

export const diagKo: Record<'OK' | 'Warning' | 'Error', string> = {
  OK: '정상',
  Warning: '주의',
  Error: '오류',
}

// 화면 제목 (영문 / 한글 병기)
export const pageTitle: Record<PageKey, { en: string; ko: string }> = {
  home: { en: 'Home', ko: '관제 홈' },
  map: { en: 'Map', ko: '실시간 지도' },
  emergency: { en: 'Emergency', ko: '응급 출동' },
  robots: { en: 'Robots', ko: '로봇 관리' },
  supplies: { en: 'Supplies', ko: 'AED 소모품' },
  reports: { en: 'Reports', ko: '출동 기록' },
  settings: { en: 'Settings', ko: '설정' },
}
