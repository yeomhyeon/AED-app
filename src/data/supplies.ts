import type { Supply } from '../types'

export const supplies: Supply[] = [
  { id: 's1', name: 'AED 배터리', icon: 'Battery', quantity: '5개', expiry: '2027.02.01', status: 'Good', owner: '박지훈' },
  { id: 's2', name: '성인용 패드', icon: 'Zap', quantity: '5세트', expiry: '2026.08.12', status: 'Good', owner: '박지훈' },
  { id: 's3', name: '소아용 패드', icon: 'Zap', quantity: '3세트', expiry: '2026.07.30', status: 'Replace soon', owner: '박지훈' },
  { id: 's4', name: 'CPR 마스크', icon: 'HeartPulse', quantity: '6개', expiry: '2027.05.10', status: 'Good', owner: '김서연' },
  { id: 's5', name: '의료용 장갑', icon: 'ShieldCheck', quantity: '2팩', status: 'Low stock', owner: '김서연' },
  { id: 's6', name: '가위', icon: 'Scissors', quantity: '4개', status: 'Good', owner: '김서연' },
  { id: 's7', name: '알코올 스왑', icon: 'Droplet', quantity: '3박스', expiry: '2026.09.01', status: 'Good', owner: '이민호' },
  { id: 's8', name: 'CPR 보조장갑', icon: 'Activity', quantity: '2쌍', battery: 34, status: 'Charge required', owner: '이민호' },
  { id: 's9', name: '안내 카드', icon: 'ClipboardCheck', quantity: '10개', status: 'Good', owner: '이민호' },
]
