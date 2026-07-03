import type { MapMarker } from '../types'

export const floors = ['B1', '1F', '2F', '3F'] as const
export type Floor = (typeof floors)[number]

// 층별 고정 설비 마커 (로봇 마커는 robots 데이터에서 파생)
export const fixedMarkers: Record<Floor, MapMarker[]> = {
  B1: [
    { id: 'dock-b1', kind: 'dock', label: 'Charging Dock', x: 20, y: 70 },
    { id: 'aed-b1', kind: 'aed', label: 'AED Station B1', x: 66, y: 40 },
    { id: 'cctv-b1a', kind: 'cctv', label: 'CCTV-101', x: 40, y: 24 },
    { id: 'sos-b1', kind: 'sos', label: 'SOS Parking Lot', x: 78, y: 74 },
  ],
  '1F': [
    { id: 'aed-1f', kind: 'aed', label: 'AED Station 1F', x: 60, y: 30 },
    { id: 'cctv-1fa', kind: 'cctv', label: 'CCTV-110', x: 28, y: 22 },
    { id: 'cctv-1fb', kind: 'cctv', label: 'CCTV-118', x: 72, y: 62 },
    { id: 'sos-1f', kind: 'sos', label: 'SOS Info Desk', x: 46, y: 68 },
  ],
  '2F': [
    { id: 'aed-2f', kind: 'aed', label: 'AED Station 2F', x: 30, y: 30 },
    { id: 'cctv-204', kind: 'cctv', label: 'CCTV-204', x: 62, y: 40 },
    { id: 'sos-2f', kind: 'sos', label: 'SOS Zone C', x: 66, y: 62 },
    { id: 'cctv-2fb', kind: 'cctv', label: 'CCTV-208', x: 24, y: 70 },
  ],
  '3F': [
    { id: 'aed-3f', kind: 'aed', label: 'AED Station 3F', x: 40, y: 60 },
    { id: 'cctv-3fa', kind: 'cctv', label: 'CCTV-301', x: 70, y: 26 },
    { id: 'sos-3f', kind: 'sos', label: 'SOS West Wing', x: 78, y: 34 },
  ],
}
