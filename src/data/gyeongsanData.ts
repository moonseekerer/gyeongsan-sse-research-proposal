export type RegionName = '자인면' | '와촌면' | '남산면' | '하양읍' | '압량읍';

export type PlaceCategory = 'lodging' | 'shop' | 'experience' | 'landmark';

export interface PlaceItem {
  id: string;
  name: string;
  category: PlaceCategory;
  region: RegionName;
  address: string;
  lat: number;
  lng: number;
  summary: string;
  description: string;
  tags: string[];
  highlightBenefit: string;
  priceRange: string;
  operatingHours: string;
  voucherEligible: boolean;
  isSampleData: boolean;
  occupancyRate?: number;
  maxGuests?: number;
  linkedLandmark?: string;
  officialUrl?: string;
  officialUrlLabel?: string;
}

export interface StayPass {
  id: string;
  code: string;
  holderName: string;
  stayPlaceId: string;
  stayPlaceName: string;
  region: RegionName;
  checkIn: string;
  checkOut: string;
  nights: number;
  initialBalance: number;
  balance: number;
  status: 'ACTIVE' | 'EXPIRED';
  issuedAt: string;
  stamps: string[];
}

export interface PassTransaction {
  id: string;
  passCode: string;
  placeId: string;
  placeName: string;
  category: PlaceCategory;
  region: RegionName;
  amount: number;
  timestamp: string;
  type: 'ISSUE' | 'SPEND' | 'STAMP';
}

export interface MonthlyMetric {
  month: string;
  visits: number;
  passesUsed: number;
  voucherSpendManwon: number;
  occupancyRate: number;
}

export const REGIONS: RegionName[] = ['자인면', '와촌면', '남산면', '하양읍', '압량읍'];

export const CATEGORY_META: Record<
  PlaceCategory,
  {
    label: string;
    color: string;
    tagClass: string;
    shortLabel: string;
    markerCode: string;
    iconPaths: string;
  }
> = {
  lodging: {
    label: '빈집 공유숙박',
    shortLabel: '빈집숙박',
    color: '#184c3b',
    tagClass: 'tag-lodging',
    markerCode: '숙',
    // 한옥 곡선 지붕과 대문 실루엣
    iconPaths:
      '<path d="M2.5 10.5C6.5 9.2 9.5 6.8 12 4.2C14.5 6.8 17.5 9.2 21.5 10.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5 10.5V19.5H19V10.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/><path d="M9.8 19.5V14.2H14.2V19.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/>',
  },
  shop: {
    label: '로컬 상점',
    shortLabel: '로컬상점',
    color: '#a93f22',
    tagClass: 'tag-shop',
    markerCode: '상',
    // 로컬 상점 차양(어닝)과 매대
    iconPaths:
      '<path d="M3.5 9.5L5.2 4.5H18.8L20.5 9.5" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/><path d="M3.5 9.5C3.5 11 4.7 12 6.2 12C7.7 12 8.8 11 9.1 9.8C9.5 11 10.6 12 12 12C13.4 12 14.5 11 14.9 9.8C15.2 11 16.3 12 17.8 12C19.3 12 20.5 11 20.5 9.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M5.5 12V19.5H18.5V12" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/>',
  },
  experience: {
    label: '지역 체험',
    shortLabel: '지역체험',
    color: '#8c6010',
    tagClass: 'tag-experience',
    markerCode: '체',
    // 공예·체험 꽃별(여원화관/문화체험) 아이콘
    iconPaths:
      '<path d="M12 3L14.3 8.8L20.5 9.3L15.8 13.4L17.2 19.5L12 16.2L6.8 19.5L8.2 13.4L3.5 9.3L9.7 8.8L12 3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/>',
  },
  landmark: {
    label: '대표 명소',
    shortLabel: '대표명소',
    color: '#1f4d6e',
    tagClass: 'tag-landmark',
    markerCode: '명',
    // 팔공산·반곡지 산봉우리와 해
    iconPaths:
      '<path d="M3 18.5L9.2 8.2L13.8 15L16.4 11.4L21 18.5H3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/><circle cx="17.2" cy="6.6" r="1.9" fill="currentColor"/>',
  },
};

export const GYEONGSAN_CENTER: [number, number] = [35.842, 128.795];

export const VOUCHER_GRANT_RULES = [
  { nights: 1, label: '1박 2일', amount: 30000 },
  { nights: 2, label: '2박 3일', amount: 50000 },
  { nights: 3, label: '3박 4일', amount: 70000 },
] as const;

export const PLACES_DATA: PlaceItem[] = [
  // 1. 빈집 공유숙박 (시연용 샘플 데이터)
  {
    id: 'stay-jain-01',
    name: '자인 고택스테이 다온채',
    category: 'lodging',
    region: '자인면',
    address: '경북 경산시 자인면 계정길 24',
    lat: 35.8185,
    lng: 128.8245,
    summary: '계정숲 도보 5분 · 유휴 농가 한옥 리모델링 독채 (최대 4인)',
    description:
      '자인단오제 전수교육관과 계정숲에서 도보 5분 거리의 빈 농가 한옥을 보수한 공유숙박 시설입니다. 체크인 시 숙박 일수에 따라 30,000~70,000원의 머뭄패스 바우처가 발급됩니다.',
    tags: ['빈집재생', '최대 4인', '자인단오제 연계'],
    highlightBenefit: '1박 30,000원 / 2박 50,000원 바우처 지급 · 자인단오 체험 20% 할인',
    priceRange: '1박 110,000원',
    operatingHours: '입실 15:00 / 퇴실 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 78,
    maxGuests: 4,
    linkedLandmark: '자인단오제 전수교육관 · 계정숲',
  },
  {
    id: 'stay-wachon-02',
    name: '와촌 갓바위 돌담집',
    category: 'lodging',
    region: '와촌면',
    address: '경북 경산시 와촌면 갓바위로 118',
    lat: 35.9512,
    lng: 128.7428,
    summary: '갓바위 탐방로 초입 차량 4분 · 유휴 돌담 주택 개조 (최대 4인)',
    description:
      '팔공산 갓바위 당일 참배객의 1박 체류 전환을 목표로 설정한 와촌면 유휴 주택 숙소입니다. 인근 산채비빔밥 식당 및 새벽 숲길 트레킹과 바우처가 연동됩니다.',
    tags: ['갓바위 권역', '최대 4인', '주차 2면'],
    highlightBenefit: '1박 30,000원 / 2박 50,000원 바우처 지급 · 숲길 트레킹 3,000원 우대',
    priceRange: '1박 125,000원',
    operatingHours: '입실 15:00 / 퇴실 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 84,
    maxGuests: 4,
    linkedLandmark: '팔공산 갓바위',
  },
  {
    id: 'stay-namsan-03',
    name: '남산 반곡지 버들마루',
    category: 'lodging',
    region: '남산면',
    address: '경북 경산시 남산면 반곡리 142-3',
    lat: 35.7924,
    lng: 128.8112,
    summary: '반곡지 제방 도보 7분 · 과수원 인접 유휴 농가 개조 (최대 3인)',
    description:
      '반곡지 인근 빈 농가주택을 개조한 숙소입니다. 이른 아침 반곡지 산책 후 반곡지 찻집 및 필름카메라 출사 체험에 머뭄패스 QR 바우처를 사용할 수 있습니다.',
    tags: ['반곡지 도보권', '최대 3인', '과수원 인접'],
    highlightBenefit: '1박 30,000원 / 2박 50,000원 바우처 지급 · 출사 엽서 2매 인화',
    priceRange: '1박 135,000원',
    operatingHours: '입실 15:00 / 퇴실 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 89,
    maxGuests: 3,
    linkedLandmark: '반곡지 (왕버들 저수지)',
  },
  {
    id: 'stay-hayang-04',
    name: '하양 대추골 청년한옥',
    category: 'lodging',
    region: '하양읍',
    address: '경북 경산시 하양읍 대추길 52',
    lat: 35.9105,
    lng: 128.8186,
    summary: '도시철도 1호선 하양역 도보 10분 · 2인 소형 빈집 재생 숙소',
    description:
      '대구도시철도 1호선 하양역 이용객을 겨냥한 대중교통 연계형 빈집 공유숙박입니다. 하양 로컬푸드 직매장에서 대추·복숭아 가공품 구매 시 잔여 바우처를 100원 단위로 정산할 수 있습니다.',
    tags: ['하양역 연계', '최대 2인', '대중교통 접근'],
    highlightBenefit: '1박 30,000원 / 2박 50,000원 바우처 지급 · 로컬푸드 직매장 연동',
    priceRange: '1박 95,000원',
    operatingHours: '입실 15:00 / 퇴실 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 72,
    maxGuests: 2,
    linkedLandmark: '팔공산 갓바위 · 하양권',
  },
  {
    id: 'stay-apryang-05',
    name: '압량 삼성현 들녘스테이',
    category: 'lodging',
    region: '압량읍',
    address: '경북 경산시 압량읍 삼성현로 89',
    lat: 35.8332,
    lng: 128.7654,
    summary: '삼성현 역사문화공원 차량 7분 · 가족용 독채 빈집 (최대 5인)',
    description:
      '삼성현 역사문화공원 방문 가족을 대상으로 한 압량읍 유휴 단독주택 리모델링 숙소입니다. 압량 수제막걸리 양조장 및 다도·서예 체험과 바우처가 연결됩니다.',
    tags: ['삼성현 권역', '최대 5인', '가족 독채'],
    highlightBenefit: '1박 30,000원 / 2박 50,000원 바우처 지급 · 다도 체험 2,000원 우대',
    priceRange: '1박 120,000원',
    operatingHours: '입실 15:00 / 퇴실 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 68,
    maxGuests: 5,
    linkedLandmark: '삼성현 역사문화공원',
  },

  // 2. 로컬 상점 (시연용 샘플 가맹점)
  {
    id: 'shop-jain-01',
    name: '자인 대추방앗간 로스터리',
    category: 'shop',
    region: '자인면',
    address: '경북 경산시 자인면 설총로 812',
    lat: 35.8152,
    lng: 128.8294,
    summary: '경산 대추라떼(6,000원)·수제 대추청(14,000원) 판매 로컬 카페',
    description:
      '구 방앗간 건물을 활용한 자인면 가맹점입니다. 머뭄패스 QR 바우처 전액 사용이 가능하며, 음료 주문 시 대추칩 시식본을 제공합니다.',
    tags: ['바우처 가맹점', '경산대추', '로컬카페'],
    highlightBenefit: 'QR 바우처 결제 가능 · 음료 1잔당 1,000원 추가 할인',
    priceRange: '5,000원 ~ 18,000원',
    operatingHours: '10:00 ~ 20:00 (화요일 휴무)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-namsan-02',
    name: '반곡지 앞 찻집 연못',
    category: 'shop',
    region: '남산면',
    address: '경북 경산시 남산면 반곡길 19',
    lat: 35.7888,
    lng: 128.8065,
    summary: '연잎차(6,500원)·경산 복숭아 다과 세트(12,000원) 마을 협동 찻집',
    description:
      '반곡지 산책로 입구에 위치한 주민 협동 운영 찻집입니다. 바우처 결제 및 반곡지 스탬프 인증 시 추가 할인 혜택이 적용됩니다.',
    tags: ['바우처 가맹점', '반곡지 입구', '주민협동'],
    highlightBenefit: 'QR 바우처 결제 가능 · 반곡지 스탬프 인증 시 10% 추가 할인',
    priceRange: '6,000원 ~ 22,000원',
    operatingHours: '09:30 ~ 19:30',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-wachon-03',
    name: '와촌 산채비빔밥 할매집',
    category: 'shop',
    region: '와촌면',
    address: '경북 경산시 와촌면 갓바위로 215',
    lat: 35.9598,
    lng: 128.7362,
    summary: '팔공산 산채비빔밥(11,000원)·된장찌개 정식(13,000원) 향토식당',
    description:
      '갓바위 탐방로 인근 향토식당 가맹점입니다. 머뭄패스 QR 바우처로 식사 대금을 즉시 차감 결제할 수 있습니다.',
    tags: ['바우처 가맹점', '향토음식', '갓바위권'],
    highlightBenefit: 'QR 바우처 결제 가능 · 2인 이상 주문 시 도토리묵 1접시 제공',
    priceRange: '11,000원 ~ 32,000원',
    operatingHours: '08:00 ~ 19:30',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-hayang-04',
    name: '하양 로컬푸드 직매장·베이커리',
    category: 'shop',
    region: '하양읍',
    address: '경북 경산시 하양읍 하양로 140',
    lat: 35.9142,
    lng: 128.8235,
    summary: '경산 대추·복숭아·샤인머스캣 직거래 및 우리밀 대추빵(4,500원~)',
    description:
      '귀가 전 잔여 바우처를 100원 단위로 분할 소진할 수 있는 농특산물 직매장 가맹점입니다.',
    tags: ['바우처 가맹점', '농특산물', '잔액 분할결제'],
    highlightBenefit: 'QR 바우처 100원 단위 분할 결제 가능',
    priceRange: '4,500원 ~ 45,000원',
    operatingHours: '09:00 ~ 20:00',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-apryang-05',
    name: '압량 수제막걸리 양조장',
    category: 'shop',
    region: '압량읍',
    address: '경북 경산시 압량읍 부적길 38',
    lat: 35.8276,
    lng: 128.7748,
    summary: '경산 쌀·대추 수제 탁주 보틀(9,000원~) 및 3종 시음장',
    description:
      '압량읍 지역 농산물로 빚은 전통주 판매 가맹점입니다. 숙박객 바우처 결제 시 무료 시음 3종을 제공합니다.',
    tags: ['바우처 가맹점', '지역전통주', '대추탁주'],
    highlightBenefit: 'QR 바우처 결제 가능 · 시음 3종 무료 제공',
    priceRange: '8,000원 ~ 28,000원',
    operatingHours: '11:00 ~ 20:00 (월요일 휴무)',
    voucherEligible: true,
    isSampleData: true,
  },

  // 3. 지역 체험 (시연용 샘플 체험장)
  {
    id: 'exp-jain-01',
    name: '자인단오제 여원화관 공예 체험',
    category: 'experience',
    region: '자인면',
    address: '경북 경산시 자인면 계정숲길 11',
    lat: 35.8211,
    lng: 128.8271,
    summary: '국가무형유산 자인단오제 해설 + 미니 여원화관 제작 (60분, 15,000원)',
    description:
      '문화해설사와 함께 한장군 설화 및 자인단오제 유래를 듣고 미니 여원화관을 제작하는 체험입니다.',
    tags: ['바우처 체험', '자인단오제', '60분 과정'],
    highlightBenefit: '바우처 전액 결제 가능 · 빈집 숙박객 20% 우대(12,000원)',
    priceRange: '1인 15,000원',
    operatingHours: '10:30 / 14:00 / 16:00 (1일 3회)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'exp-wachon-02',
    name: '와촌 갓바위 새벽 숲길 트레킹',
    category: 'experience',
    region: '와촌면',
    address: '경북 경산시 와촌면 대한리 44',
    lat: 35.9665,
    lng: 128.7318,
    summary: '숲해설가 동행 팔공산 갓바위 일출 탐방 (180분, 18,000원)',
    description:
      '와촌면 빈집 숙박객 연계 새벽 트레킹 프로그램으로, 대추차 보온병 대여가 포함됩니다.',
    tags: ['바우처 체험', '갓바위', '180분 과정'],
    highlightBenefit: '바우처 결제 가능 · 웰컴 대추차 보온병 대여 포함',
    priceRange: '1인 18,000원',
    operatingHours: '06:00 ~ 09:00 (주말·사전예약)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'exp-namsan-03',
    name: '남산 반곡지 필름카메라 출사',
    category: 'experience',
    region: '남산면',
    address: '경북 경산시 남산면 반곡리 201',
    lat: 35.7905,
    lng: 128.8034,
    summary: '반곡지 왕버들 반영 촬영 및 현장 엽서 인화 (60분, 20,000원)',
    description:
      '지역 사진작가 안내로 반곡지 촬영 포인트를 돌고 엽서 2매를 인화하는 체험입니다.',
    tags: ['바우처 체험', '반곡지', '60분 과정'],
    highlightBenefit: '바우처 결제 가능 · 인화 엽서 2매 기본 포함',
    priceRange: '1인 20,000원',
    operatingHours: '08:00 / 16:00 (사전예약)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'exp-apryang-04',
    name: '압량 삼성현 전통 다도·서예',
    category: 'experience',
    region: '압량읍',
    address: '경북 경산시 압량읍 유곡길 15',
    lat: 35.8225,
    lng: 128.7691,
    summary: '삼성현(원효·설총·일연) 어록 부채 서예 및 다도 (70분, 15,000원)',
    description:
      '삼성현 역사문화공원 방문 연계 프로그램으로, 전통 다식과 함께 붓글씨 부채를 제작합니다.',
    tags: ['바우처 체험', '삼성현', '70분 과정'],
    highlightBenefit: '바우처 결제 가능 · 수제 대추다식 1인분 포함',
    priceRange: '1인 15,000원',
    operatingHours: '11:00 ~ 17:00',
    voucherEligible: true,
    isSampleData: true,
  },

  // 4. 경산 대표 명소 (실제 경산시 명소)
  {
    id: 'landmark-gatbawi',
    name: '팔공산 갓바위 (관봉석조여래좌상)',
    category: 'landmark',
    region: '와촌면',
    address: '경북 경산시 와촌면 갓바위로 699',
    lat: 35.9786,
    lng: 128.7279,
    summary: '보물 제431호 · 와촌면 빈집숙박 연계 핵심 거점 명소',
    description:
      '경산시 와촌면 팔공산 관봉 정상에 위치한 통일신라시대 석조여래좌상입니다. 스탬프 인증 시 머뭄패스 보너스 바우처 2,000원이 적립됩니다.',
    tags: ['실제 명소', '보물 제431호', '스탬프 +2,000원'],
    highlightBenefit: '머뭄패스 스탬프 인증 시 보너스 바우처 +2,000원 즉시 적립',
    priceRange: '입장 무료',
    operatingHours: '상시 개방',
    voucherEligible: false,
    isSampleData: false,
    officialUrl: 'http://www.seonbonsa.org',
    officialUrlLabel: '선본사 공식 홈페이지 ↗',
  },
  {
    id: 'landmark-bangokji',
    name: '반곡지 (왕버들 저수지)',
    category: 'landmark',
    region: '남산면',
    address: '경북 경산시 남산면 반곡리 246',
    lat: 35.7896,
    lng: 128.8049,
    summary: '수령 수백 년 왕버들 제방 · 남산면 체류·출사 거점 명소',
    description:
      '경산시 남산면 반곡리의 저수지로 왕버들 군락과 호수 반영으로 알려진 실제 관광지입니다. 스탬프 인증 시 보너스 바우처 2,000원이 적립됩니다.',
    tags: ['실제 명소', '경산 8경', '스탬프 +2,000원'],
    highlightBenefit: '머뭄패스 스탬프 인증 시 보너스 바우처 +2,000원 즉시 적립',
    priceRange: '입장 무료',
    operatingHours: '상시 개방',
    voucherEligible: false,
    isSampleData: false,
    officialUrl: 'https://gsctf.or.kr/user/festival/tour/view?boardIdx=388',
    officialUrlLabel: '경산문화관광재단 반곡지 안내 ↗',
  },
  {
    id: 'landmark-samseonghyeon',
    name: '삼성현 역사문화공원',
    category: 'landmark',
    region: '남산면',
    address: '경북 경산시 남산면 삼성현공원로 59',
    lat: 35.8055,
    lng: 128.7916,
    summary: '원효·설총·일연 역사문화관 및 야외 테마공원',
    description:
      '경산 출신 세 성현을 기리는 공원으로 역사문화관·국궁장 등을 갖추고 있습니다. 압량읍·남산면 숙소와 연계되며 스탬프 인증 시 +2,000원이 적립됩니다.',
    tags: ['실제 명소', '삼성현', '스탬프 +2,000원'],
    highlightBenefit: '머뭄패스 스탬프 인증 시 보너스 바우처 +2,000원 즉시 적립',
    priceRange: '공원 무료 / 전시관 일부 유료',
    operatingHours: '09:30 ~ 18:00 (월요일 휴관)',
    voucherEligible: false,
    isSampleData: false,
    officialUrl: 'http://samseonghyeon.gbgs.go.kr',
    officialUrlLabel: '삼성현역사문화공원 홈페이지 ↗',
  },
  {
    id: 'landmark-jaindano',
    name: '자인단오제 전수교육관 · 계정숲',
    category: 'landmark',
    region: '자인면',
    address: '경북 경산시 자인면 계정길 7',
    lat: 35.8199,
    lng: 128.8262,
    summary: '국가무형유산 자인단오제 전승지 및 계정숲 문화 거점',
    description:
      '자인면 원도심 빈집 숙소, 대추 로스터리, 여원화관 체험과 도보로 연결되는 실제 문화 거점입니다. 스탬프 인증 시 +2,000원이 적립됩니다.',
    tags: ['실제 명소', '국가무형유산', '스탬프 +2,000원'],
    highlightBenefit: '머뭄패스 스탬프 인증 시 보너스 바우처 +2,000원 즉시 적립',
    priceRange: '입장 무료',
    operatingHours: '09:00 ~ 18:00',
    voucherEligible: false,
    isSampleData: false,
    officialUrl: 'http://jaindano.or.kr',
    officialUrlLabel: '경산자인단오제 공식 홈페이지 ↗',
  },
];

export const INITIAL_PASSES: StayPass[] = [
  {
    id: 'pass-demo-001',
    code: 'GS-STAY-2026-0418',
    holderName: '김경산',
    stayPlaceId: 'stay-namsan-03',
    stayPlaceName: '남산 반곡지 버들마루',
    region: '남산면',
    checkIn: '2026-12-14',
    checkOut: '2026-12-16',
    nights: 2,
    initialBalance: 50000,
    balance: 36000,
    status: 'ACTIVE',
    issuedAt: '2026-12-14 10:15',
    stamps: ['반곡지 (왕버들 저수지)', '삼성현 역사문화공원'],
  },
  {
    id: 'pass-demo-002',
    code: 'GS-STAY-2026-0419',
    holderName: '이서연',
    stayPlaceId: 'stay-jain-01',
    stayPlaceName: '자인 고택스테이 다온채',
    region: '자인면',
    checkIn: '2026-12-14',
    checkOut: '2026-12-15',
    nights: 1,
    initialBalance: 30000,
    balance: 20500,
    status: 'ACTIVE',
    issuedAt: '2026-12-14 11:40',
    stamps: ['자인단오제 전수교육관 · 계정숲'],
  },
];

export const INITIAL_TRANSACTIONS: PassTransaction[] = [
  {
    id: 'tx-105',
    passCode: 'GS-STAY-2026-0419',
    placeId: 'exp-jain-01',
    placeName: '자인단오제 여원화관 공예 체험',
    category: 'experience',
    region: '자인면',
    amount: 11500,
    timestamp: '2026-12-14 13:45',
    type: 'SPEND',
  },
  {
    id: 'tx-103',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'shop-jain-01',
    placeName: '자인 대추방앗간 로스터리',
    category: 'shop',
    region: '자인면',
    amount: 6000,
    timestamp: '2026-12-14 13:05',
    type: 'SPEND',
  },
  {
    id: 'tx-104s',
    passCode: 'GS-STAY-2026-0419',
    placeId: 'landmark-jaindano',
    placeName: '자인단오제 전수교육관 · 계정숲 스탬프 보너스',
    category: 'landmark',
    region: '자인면',
    amount: 2000,
    timestamp: '2026-12-14 12:30',
    type: 'STAMP',
  },
  {
    id: 'tx-102s',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'landmark-samseonghyeon',
    placeName: '삼성현 역사문화공원 스탬프 보너스',
    category: 'landmark',
    region: '남산면',
    amount: 2000,
    timestamp: '2026-12-14 12:10',
    type: 'STAMP',
  },
  {
    id: 'tx-104',
    passCode: 'GS-STAY-2026-0419',
    placeId: 'stay-jain-01',
    placeName: '자인 고택스테이 다온채 (1박 발급)',
    category: 'lodging',
    region: '자인면',
    amount: 30000,
    timestamp: '2026-12-14 11:40',
    type: 'ISSUE',
  },
  {
    id: 'tx-102',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'shop-namsan-02',
    placeName: '반곡지 앞 찻집 연못',
    category: 'shop',
    region: '남산면',
    amount: 12000,
    timestamp: '2026-12-14 11:20',
    type: 'SPEND',
  },
  {
    id: 'tx-101s',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'landmark-bangokji',
    placeName: '반곡지 (왕버들 저수지) 스탬프 보너스',
    category: 'landmark',
    region: '남산면',
    amount: 2000,
    timestamp: '2026-12-14 10:45',
    type: 'STAMP',
  },
  {
    id: 'tx-101',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'stay-namsan-03',
    placeName: '남산 반곡지 버들마루 (2박 발급)',
    category: 'lodging',
    region: '남산면',
    amount: 50000,
    timestamp: '2026-12-14 10:15',
    type: 'ISSUE',
  },
];

export const MONTHLY_STATS_BASE: MonthlyMetric[] = [
  { month: '2026.07', visits: 640, passesUsed: 182, voucherSpendManwon: 495, occupancyRate: 61 },
  { month: '2026.08', visits: 890, passesUsed: 264, voucherSpendManwon: 730, occupancyRate: 74 },
  { month: '2026.09', visits: 1020, passesUsed: 315, voucherSpendManwon: 885, occupancyRate: 79 },
  { month: '2026.10', visits: 1340, passesUsed: 428, voucherSpendManwon: 1210, occupancyRate: 86 },
  { month: '2026.11', visits: 1180, passesUsed: 376, voucherSpendManwon: 1045, occupancyRate: 81 },
  { month: '2026.12', visits: 965, passesUsed: 318, voucherSpendManwon: 912, occupancyRate: 78 },
];

export const BASE_SHOP_SPEND: Record<string, { amount: number; count: number }> = {
  'shop-jain-01': { amount: 2480000, count: 198 },
  'shop-namsan-02': { amount: 2940000, count: 214 },
  'shop-wachon-03': { amount: 3120000, count: 165 },
  'shop-hayang-04': { amount: 1860000, count: 112 },
  'shop-apryang-05': { amount: 1420000, count: 88 },
  'exp-jain-01': { amount: 1650000, count: 118 },
  'exp-wachon-02': { amount: 1380000, count: 79 },
  'exp-namsan-03': { amount: 1520000, count: 81 },
  'exp-apryang-04': { amount: 940000, count: 66 },
};
