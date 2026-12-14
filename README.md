# 경산 머뭄패스 (Gyeongsan Stay-Link Pass) — MVP

**제3회 공유숙박을 활용한 지역관광 활성화 방안 공모전** 시연용 웹 애플리케이션입니다.  
경산시 5개 읍·면(자인면, 와촌면, 남산면, 하양읍, 압량읍)의 빈집 공유숙박과 로컬 상점, 지역 체험, 대표 명소(팔공산 갓바위, 반곡지, 삼성현 역사문화공원, 자인단오제 전수교육관·계정숲)를 디지털 QR 바우처 패스로 연결하는 체류형 관광 운영 모델을 시연합니다.

> **데이터 안내**: 빈집 숙소 5개소, 로컬 상점 5개소, 지역 체험 4개소 및 지자체 통계 수치는 공모전 시연용 **샘플 데이터**이며 UI 내 `[샘플]` / `시연용 샘플` 라벨로 구분 표기되어 있습니다. 4대 대표 명소(팔공산 갓바위, 반곡지, 삼성현 역사문화공원, 자인단오제 전수교육관·계정숲)는 경산시 실제 명소입니다.

## 화면 구성 (3 Screens)

1. **지도 · 거점 대장 (`ExploreScreen`)**
   - 경산시 5개 읍·면 18개 거점의 Leaflet 인터랙티브 지도, 분류·읍면 필터, 키워드 검색
   - 선택 거점 명세표(소재지·운영시간·이용요금·패스 혜택·시연 가동률) 및 패스 발급/QR 결제 시연 바로가기
2. **머뭄패스 QR (`PassQrScreen`)**
   - 인쇄형 지자체 체류패스 문서 형식의 전자증표(실시간 QR 코드, 바우처 잔액, 체류 기간, 4대 명소 스탬프 인증 `+2,000원`)
   - 가맹점 QR 바우처 결제 시연, 신규 데모 패스 발급(1박 30,000원 / 2박 50,000원 / 3박 70,000원), 거래 원장 테이블
3. **운영 통계 원장 (`AdminDashboardScreen`)**
   - 핵심 운영 지표 요약표(체류 방문객, 패스 사용 건수, 가맹점 바우처 소비액, 평균 가동률)
   - 월별 추이 선형 차트, 가맹점·체험장별 소비 막대 차트, 읍·면별 빈집 가동률 명세표, 실시간 발급·결제 원장

## 실행 및 빌드

```bash
npm install && npm run dev
```

프로덕션 빌드(GitHub Pages `/gyeongsan-stay-link-pass/` 경로 반영):

```bash
npm run build
npm run preview
```

## GitHub 참고 저장소 및 라이선스 검토 내역

본 MVP의 모든 UI 설계와 애플리케이션 코드는 **독자적으로 작성된 오리지널 코드**이며, 참고 저장소의 코드·에셋·텍스트는 라이선스와 무관하게 일절 복사하지 않았습니다.

### 설계·구조 참고 저장소 (코드 미복사)

| GitHub 저장소 | 참고 영역 | 라이선스 | 비고 |
| --- | --- | --- | --- |
| [`alphagov/govuk-frontend`](https://github.com/alphagov/govuk-frontend) | 공공 서비스 타이포그래피·명세표·직각 보더 원칙 | **MIT** | 설계 원칙만 참고, 코드 미복사 |
| [`KRDS-uiux/krds-uiux`](https://github.com/bytonylee/future-krds) (KRDS) | 한국 공공 서비스 상단 안내바·국문 위계 | **ISC / KRDS 이용약관** | 설계 원칙만 참고, 코드 미복사 |
| [`Amsterdam/amsterdam-app-frontend`](https://github.com/Amsterdam/amsterdam-app-frontend) | 지자체 방문객·시민 통합 앱 정보 구조 | **EUPL-1.2** | 구조 개념만 참고, 코드 미복사 |
| [`viochris/hanami-japan-showcase`](https://github.com/viochris/hanami-japan-showcase) | 권역 필터 + Leaflet 지도 연동 패턴 | 라이선스 미명시 | 개념 참고만 수행, 코드 미복사 |
| [`gopinathchinnaraj/explore-india`](https://github.com/gopinathchinnaraj/explore-india) | 지역 관광 거점 지도 탐색 구조 | 라이선스 미명시 | 개념 참고만 수행, 코드 미복사 |
| [`MandalaChain/levy-demo-app`](https://github.com/MandalaChain/levy-demo-app) | 관광 디지털 바우처·QR 검증·지자체 감사 원장 흐름 | 라이선스 미명시 | 개념 참고만 수행, 코드 미복사 |
| [`satnaing/shadcn-admin`](https://github.com/satnaing/shadcn-admin) | 관리자 분석 화면 정보 구성 | **MIT** | 개념 참고만 수행, 코드 미복사 |
| [`zhancompusat/DenisTec-wifi-billing-system`](https://github.com/zhancompusat/DenisTec-wifi-billing-system) | QR 바우처 발급·차감 상태 전이 | **MIT** | 개념 참고만 수행, 코드 미복사 |

### 직접 사용 npm 의존성

| 패키지 | 저장소 | 라이선스 | 용도 |
| --- | --- | --- | --- |
| `leaflet` | [`Leaflet/Leaflet`](https://github.com/Leaflet/Leaflet) | **BSD-2-Clause** | 인터랙티브 지도 |
| `qrcode.react` | [`zpao/qrcode.react`](https://github.com/zpao/qrcode.react) | **ISC** (내장 QR 생성기 **MIT**) | 실시간 QR SVG 생성 |
| `recharts` | [`recharts/recharts`](https://github.com/recharts/recharts) | **MIT** | 월별 추이·가맹점 소비 차트 |
| `lucide-react` | [`lucide-icons/lucide`](https://github.com/lucide-icons/lucide) | **ISC** | 절제된 라인 아이콘 |
