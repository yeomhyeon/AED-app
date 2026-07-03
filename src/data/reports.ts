import type { DispatchRecord } from '../types'

export const dispatches: DispatchRecord[] = [
  { id: 'd1', date: '2026.07.01', type: 'Drill', location: '1F 메인 아트리움', robot: 'R-01', responseTime: '1분 36초', result: 'Completed' },
  { id: 'd2', date: '2026.06.28', type: 'False Alarm', location: '2F 푸드코트', robot: 'R-04', responseTime: '1분 22초', result: 'Cancelled' },
  { id: 'd3', date: '2026.06.20', type: 'Emergency', location: 'B1 주차장', robot: 'R-02', responseTime: '1분 55초', result: 'Assisted' },
  { id: 'd4', date: '2026.06.11', type: 'Drill', location: '3F 서측 구역', robot: 'R-03', responseTime: '1분 48초', result: 'Completed' },
  { id: 'd5', date: '2026.06.03', type: 'Emergency', location: '1F 메인 아트리움', robot: 'R-01', responseTime: '1분 29초', result: 'Assisted' },
]

export const inspectionLog = [
  { id: 'i1', title: 'AED 패드 교체', target: 'R-02', date: '2026.06.30' },
  { id: 'i2', title: 'CPR 글러브 충전', target: 'R-04', date: '2026.06.29' },
  { id: 'i3', title: '로봇 자가 점검 통과', target: 'R-01', date: '2026.06.28' },
  { id: 'i4', title: '라이다 보정 완료', target: 'R-03', date: '2026.06.24' },
]

// 최근 6개월 월별 출동 수 (막대 그래프용)
export const monthlyDispatches = [
  { month: '2월', count: 4 },
  { month: '3월', count: 6 },
  { month: '4월', count: 5 },
  { month: '5월', count: 8 },
  { month: '6월', count: 7 },
  { month: '7월', count: 3 },
]
