# 경산 머뭄패스 (Gyeongsan Stay-Link Pass) — MVP

**제3회 공유숙박을 활용한 지역관광 활성화 방안 공모전** 시연용 프로토타입 웹 애플리케이션입니다.  
경산시 읍·면(자인면, 와촌면, 남산면, 하양읍, 압량읍)의 빈집 공유숙박을 로컬 상점·지역 체험·대표 명소(갓바위, 반곡지, 삼성현 역사문화공원, 자인단오제)와 디지털 QR 바우처 패스로 연결하는 체류형 관광 모델을 시연합니다.

> **안내 (샘플 데이터)**: 본 앱에 포함된 빈집 숙소, 로컬 상점, 체험 프로그램 및 지자체 통계 수치는 공모전 시연을 위해 작성된 **샘플 데이터**이며, UI 내 `[샘플]` / `시연용 샘플 데이터` 배지로 명확히 구분되어 있습니다. (갓바위·반곡지·삼성현 역사문화공원·자인단오제 전수교육관은 경산시 실제 명소입니다.)

## 주요 화면 (3 Screens)

1. **지도 · 탐색 (`ExploreScreen`)**
   - 경산시 5개 읍·면(자인면·와촌면·남산면·하양읍·압량읍) 빈집 공유숙박, 로컬 상점, 지역 체험, 대표 명소를 Leaflet 인터랙티브 지도와 필터링 가능한 목록으로 제공
   - 숙소/가맹점 상세 정보에서 머뭄패스 발급 또는 QR 결제 시연 화면으로 바로 이동
2. **머뭄패스 QR (`PassQrScreen`)**
   - 숙박 일수(1~3박)에 연동해 자동 산정되는 바우처 잔액과 실시간 렌더링 QR 코드(`qrcode.react`) 표시
   - 신규 데모 머뭄패스 발급, 가맹점 QR 바우처 결제 시뮬레이션, 4대 거점 스탬프 인증 보너스(+2,000원) 및 이용 내역 확인
3. **운영 대시보드 (`AdminDashboardScreen`)**
   - 누적 체류 방문객, 머뭄패스 사용 건수, 가맹점별 바우처 소비액, 읍·면별 빈집 공유숙박 가동률 시각화(Recharts)
   - `머뭄패스 QR` 화면에서 패스를 새로 발급하거나 바우처를 결제하면 대시보드 KPI·차트·실시간 로그에 즉시 반영

## 실행 방법 (Run Commands)

Node.js 20 이상 환경에서 아래 명령어로 실행할 수 있습니다.

```bash
npm install && npm run dev
```

프로덕션 빌드 검증:

```bash
npm run build
npm run preview
```

## GitHub 참고 저장소 및 라이선스 검토 내역

본 MVP의 모든 애플리케이션 코드는 **독자적으로 작성된 오리지널 코드**이며, 비호환 라이선스 코드는 일절 복사하지 않았습니다. 설계 및 라이브러리 선정 시 검토한 GitHub 저장소와 라이선스는 다음과 같습니다.

| 저장소 / 라이브러리 | 용도 (참고 / 의존성) | 라이선스 | 비고 |
| --- | --- | --- | --- |
| [`Leaflet/Leaflet`](https://github.com/Leaflet/Leaflet) | 인터랙티브 지도 라이브러리 (npm 의존성) | **BSD-2-Clause** | OpenStreetMap 타일 및 커스텀 마커 구현 |
| [`zpao/qrcode.react`](https://github.com/zpao/qrcode.react) | React QR 코드 SVG 렌더링 (npm 의존성) | **ISC** (내장 QR 생성기 **MIT**) | 실시간 패스 JSON 페이로드 QR 표시 |
| [`recharts/recharts`](https://github.com/recharts/recharts) | React 통계 차트 라이브러리 (npm 의존성) | **MIT** | 월별 추이 AreaChart 및 가맹점 소비 BarChart |
| [`lucide-icons/lucide`](https://github.com/lucide-icons/lucide) | UI 아이콘 세트 (`lucide-react` 의존성) | **ISC** | 경량 SVG 아이콘 |
| [`satnaing/shadcn-admin`](https://github.com/satnaing/shadcn-admin) | 관리자 대시보드 레이아웃 참고 | **MIT** | 구조 참고만 수행, 코드 미복사 |
| [`TailAdmin/free-react-tailwind-admin-dashboard`](https://github.com/TailAdmin/free-react-tailwind-admin-dashboard) | KPI 카드 및 차트 배치 참고 | **MIT** | 구조 참고만 수행, 코드 미복사 |
| [`zhancompusat/DenisTec-wifi-billing-system`](https://github.com/zhancompusat/DenisTec-wifi-billing-system) | QR 바우처 발급/사용 흐름 참고 | **MIT** | 개념 참고만 수행, 코드 미복사 |
| [`MandalaChain/levy-demo-app`](https://github.com/MandalaChain/levy-demo-app) | 관광 디지털 바우처·지자체 대시보드 구조 참고 | 공개 저장소 (라이선스 미명시) | 개념 참고만 수행, 코드 일절 미복사 |
