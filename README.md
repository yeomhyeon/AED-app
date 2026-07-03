# ResQ Manager — Emergency Robot Control

공공시설(공항·지하철·대형몰·병원 로비)에 배치된 **AED 자율주행 로봇**을 시설 관리자가 실시간 관제하는 **iPad용 태블릿 관리자 앱** 프로토타입입니다.

- **Stack**: React + Vite + TypeScript + Tailwind CSS + lucide-react
- **Data**: 백엔드 없이 프론트엔드 mock 데이터 (`src/data`)
- **UI 무드**: Nova Poshta 레퍼런스 기반 — 강렬한 **Red + White + Black** 대비, 넓은 여백, 둥근 카드, 굵은 타이포
- **Nav**: 하단 탭바 (Home · Map · [긴급] · Robots · Supplies · Reports), 중앙 Emergency 버튼 강조
- **한영 혼합 UI**: 브랜드/메뉴/짧은 상태값은 영어, 응급 안내·버튼은 한국어

## 실행 방법

```bash
cd resq-manager
npm install
npm run dev
```

개발 서버 주소(기본 `http://localhost:5173`)를 브라우저에서 엽니다.
- **iPad(768px+)**: 태블릿 앱 레이아웃, 1024px+ 에서 2~3열 그리드
- **모바일(768px 미만)**: 1열 레이아웃
- 데스크탑에서는 최대 1200px 폭의 앱 프레임으로 중앙 정렬됩니다.

```bash
npm run build     # 타입체크 + 프로덕션 빌드
npm run preview
```

## 컬러 시스템 (`tailwind.config.js`)

| 토큰 | 값 | 용도 |
|------|-----|------|
| `primary` | #F20505 / dark #C90000 / soft #FFF1F1 | 메인 Red, 긴급/출동/위험 |
| `emergency` | #E60000 | 응급 강조 |
| `blackcard` / `darkgray` | #1E1E1E / #2A2D2F | 강조·위험 카드 |
| `canvas` / `cardgray` | #F4F5F7 / #F8F8FA | 배경·보조 |
| `ink` / `graytext` | #15202B / #6B7280 | 텍스트 |

카드 스킨 규칙: 일반=White, 출동중/재고부족=Red, 점검필요/교체예정=Black, 충전=Light Gray.

## 화면 구성

| 화면 | 설명 |
|------|------|
| **Home / 관제 홈** | Red 히어로 + 겹치는 White 요약 카드(Active Robots·AED Ready·Avg Response) + 로봇 상태 리스트 + 최근 알림 + 시스템 점검 |
| **Live Map / 실시간 지도** | 층 선택(B1~3F), Light 실내 지도 목업(Red 로봇 마커·White AED 카드·CCTV·Red SOS pulse·Black 경로), 선택 로봇 상세 패널 |
| **Emergency / 응급 출동** | Red 배경 + Black 경고 카드, 큰 ETA, `즉시 출동` → 6단계 진행 → 현장 도착·CPR 보조장갑 실시간 데이터, 보조 버튼 |
| **Robots / 로봇 관리** | pill 필터 + 상태별 색상 카드 그리드 + 상세 시트(진단·AED·제어 버튼) |
| **Supplies / AED 소모품** | 2~3열 카드 그리드(정상 White·교체 Black·부족 Red), 체크리스트/월간 점검 버튼 |
| **Reports / 출동 기록** | 통계 카드 + 월별 막대 그래프 + 출동/점검 기록 카드 리스트 |
| **Settings / 설정** | 시설·응급연결·출동승인·속도·제한구역·알림·연락처 |

## 상태 흐름 (`src/context/AppContext.tsx`)

- `simulateEmergency()` → 응급 활성화 + Emergency 화면 이동
- `dispatchNow()` → 6단계 출동 자동 진행(1.6초 간격)
- `returnToNormal()` → 평상 복귀

## 폴더 구조

```
src/
  components/  StatusBadge, StatCard, RobotCard, AlertCard, IndoorMap,
               SuppliesCard, ReportTable, RobotDetail, Sheet, AppHeader,
               BottomTabBar, ProgressBar, ActionButtons, Section
  data/        robots, alerts, supplies, reports, map (mock)
  pages/       Home, MapPage, Emergency, Robots, Supplies, Reports, Settings
  context/     AppContext (네비게이션 + 응급 상태)
  labels.ts    한/영 표시 라벨 맵
  App.tsx / main.tsx / index.css / types.ts
```
