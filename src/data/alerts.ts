import type { AlertItem } from '../types'

export const alerts: AlertItem[] = [
  { id: 'a1', level: 'warning', title: 'R-03 AED 패드 7일 후 교체 예정', time: '12분 전' },
  { id: 'a2', level: 'info', title: 'R-02 충전 도킹 복귀 완료', time: '48분 전' },
  { id: 'a3', level: 'info', title: '월간 응급 훈련 완료', time: '2시간 전' },
  { id: 'a4', level: 'warning', title: 'CPR 글러브 배터리 점검 필요', time: '3시간 전' },
  { id: 'a5', level: 'critical', title: 'R-05 카메라 모듈 오류 발생', time: '5시간 전' },
]
