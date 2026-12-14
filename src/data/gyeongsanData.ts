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
  type: 'ISSUE' | 'SPEND';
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
  { label: string; color: string; badgeClass: string; shortLabel: string }
> = {
  lodging: {
    label: '빈집 공유숙박',
    shortLabel: '빈집숙박',
    color: '#1d5642',
    badgeClass: 'badge-lodging',
  },
  shop: {
    label: '로컬 상점',
    shortLabel: '로컬상점',
    color: '#c55730',
    badgeClass: 'badge-shop',
  },
  experience: {
    label: '지역 체험',
    shortLabel: '지역체험',
    color: '#b8841e',
    badgeClass: 'badge-experience',
  },
  landmark: {
    label: '대표 명소',
    shortLabel: '대표명소',
    color: '#2d5c7f',
    badgeClass: 'badge-landmark',
  },
};

export const GYEONGSAN_CENTER: [number, number] = [35.842, 128.795];

export const PLACES_DATA: PlaceItem[] = [
  // 1. 빈집 공유숙박 (Sample Data)
  {
    id: 'stay-jain-01',
    name: '[샘플] 자인 고택스테이 · 다온채',
    category: 'lodging',
    region: '자인면',
    address: '경북 경산시 자인면 계정길 24 (샘플 주소)',
    lat: 35.8185,
    lng: 128.8245,
    summary: '계정숲 도보 5분, 40년 된 한옥 빈집을 리모델링한 마당형 공유숙박',
    description:
      '자인단오제가 열리는 계정숲 인근의 유휴 농가 한옥을 재생한 체류형 숙소입니다. 숙박 시 경산 머뭄패스 바우처가 자동 발급되어 자인면 상점과 단오 체험에 바로 사용할 수 있습니다.',
    tags: ['빈집재생', '한옥마당', '자인단오제 연계', '워케이션'],
    highlightBenefit: '1박당 머뭄바우처 30,000원 지급 + 자인단오 체험 20% 할인',
    priceRange: '1박 110,000원 (샘플)',
    operatingHours: '체크인 15:00 / 체크아웃 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 78,
    maxGuests: 4,
    linkedLandmark: '자인단오제 전수교육관 · 계정숲',
  },
  {
    id: 'stay-wachon-02',
    name: '[샘플] 와촌 갓바위 돌담집',
    category: 'lodging',
    region: '와촌면',
    address: '경북 경산시 와촌면 갓바위로 118 (샘플 주소)',
    lat: 35.9512,
    lng: 128.7428,
    summary: '팔공산 갓바위 탐방로 초입, 돌담과 툇마루를 살린 힐링 빈집 숙소',
    description:
      '새벽 갓바위 등반객과 가족 여행객을 위해 와촌면 유휴 돌담 주택을 리모델링했습니다. 산채비빔밥 로컬식당 및 숲길 트레킹 프로그램과 머뭄패스로 연결됩니다.',
    tags: ['갓바위 초입', '돌담마당', '반려동물 동반', '새벽등반'],
    highlightBenefit: '1박당 머뭄바우처 30,000원 + 갓바위 숲길 트레킹 무료 쿠폰',
    priceRange: '1박 125,000원 (샘플)',
    operatingHours: '체크인 15:00 / 체크아웃 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 84,
    maxGuests: 4,
    linkedLandmark: '팔공산 갓바위',
  },
  {
    id: 'stay-namsan-03',
    name: '[샘플] 남산 반곡지 버들마루',
    category: 'lodging',
    region: '남산면',
    address: '경북 경산시 남산면 반곡리 142-3 (샘플 주소)',
    lat: 35.7924,
    lng: 128.8112,
    summary: '반곡지 왕버들 산책로 인근, 복숭아 과수원 뷰의 감성 빈집 스테이',
    description:
      '사진 명소 반곡지 인근의 빈 농가주택을 감성 스테이로 재탄생시켰습니다. 이른 아침 물안개 피는 반곡지 산책과 인근 찻집·필름 출사 체험을 원스톱으로 즐길 수 있습니다.',
    tags: ['반곡지 도보권', '과수원 뷰', '감성숙소', '출사 베이스캠프'],
    highlightBenefit: '1박당 머뭄바우처 30,000원 + 반곡지 필름카메라 대여 혜택',
    priceRange: '1박 135,000원 (샘플)',
    operatingHours: '체크인 15:00 / 체크아웃 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 89,
    maxGuests: 3,
    linkedLandmark: '반곡지 (왕버들 저수지)',
  },
  {
    id: 'stay-hayang-04',
    name: '[샘플] 하양 대추골 청년한옥',
    category: 'lodging',
    region: '하양읍',
    address: '경북 경산시 하양읍 대추길 52 (샘플 주소)',
    lat: 35.9105,
    lng: 128.8186,
    summary: '하양역 접근성 우수, 대학가 청년 호스트가 운영하는 공유숙박',
    description:
      '대구도시철도 1호선 하양역 연장 개통과 연계해 뚜벅이 여행객이 머물기 좋은 빈집 재생 숙소입니다. 하양 로컬푸드 직매장·베이커리와 연계해 지역 농특산물 소비를 촉진합니다.',
    tags: ['하양역 연계', '청년호스트', '뚜벅이여행', '대추특화'],
    highlightBenefit: '1박당 머뭄바우처 30,000원 + 하양역 웰컴 대추음료 교환권',
    priceRange: '1박 95,000원 (샘플)',
    operatingHours: '체크인 15:00 / 체크아웃 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 72,
    maxGuests: 2,
    linkedLandmark: '팔공산 갓바위 · 하양 대추농원권',
  },
  {
    id: 'stay-apryang-05',
    name: '[샘플] 압량 삼성현 들녘스테이',
    category: 'lodging',
    region: '압량읍',
    address: '경북 경산시 압량읍 삼성현로 89 (샘플 주소)',
    lat: 35.8332,
    lng: 128.7654,
    summary: '삼성현 역사문화공원 차량 7분, 가족 단위 독채 빈집 리모델링',
    description:
      '원효·설총·일연 세 성현의 이야기를 품은 삼성현 역사문화공원과 가까운 압량읍 유휴 주택을 가족 친화형 독채 숙소로 조성했습니다.',
    tags: ['가족독채', '삼성현 연계', '다도공간', '주차편리'],
    highlightBenefit: '1박당 머뭄바우처 30,000원 + 삼성현 전통 다도 체험 우대',
    priceRange: '1박 120,000원 (샘플)',
    operatingHours: '체크인 15:00 / 체크아웃 11:00',
    voucherEligible: false,
    isSampleData: true,
    occupancyRate: 68,
    maxGuests: 5,
    linkedLandmark: '삼성현 역사문화공원',
  },

  // 2. 로컬 상점 (Sample Data — Voucher Partners)
  {
    id: 'shop-jain-01',
    name: '[샘플] 자인 대추방앗간 로스터리',
    category: 'shop',
    region: '자인면',
    address: '경북 경산시 자인면 설총로 812 (샘플 주소)',
    lat: 35.8152,
    lng: 128.8294,
    summary: '경산 특산 대추를 활용한 대추라떼·수제 대추청·디저트 로컬 카페',
    description:
      '오래된 방앗간을 개조한 자인면 대표 로컬 카페입니다. 경산 머뭄패스 QR로 결제 시 전 메뉴 10% 추가 적립 및 대추칩 시식을 제공합니다.',
    tags: ['머뭄패스 가맹점', '경산대추', '로컬카페', '디저트'],
    highlightBenefit: '머뭄패스 QR 결제 가능 · 아메리카노/대추라떼 1,000원 추가 할인',
    priceRange: '5,000원 ~ 18,000원',
    operatingHours: '10:00 ~ 20:00 (화요일 휴무)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-namsan-02',
    name: '[샘플] 반곡지 앞 찻집 연못',
    category: 'shop',
    region: '남산면',
    address: '경북 경산시 남산면 반곡길 19 (샘플 주소)',
    lat: 35.7888,
    lng: 128.8065,
    summary: '반곡지 호수 풍경을 보며 즐기는 연잎차·경산 복숭아 빙수 전문 찻집',
    description:
      '반곡지 산책 후 머뭄패스 바우처로 전통차와 계절 과일 다과를 즐길 수 있는 마을 주민 협동 운영 찻집입니다.',
    tags: ['머뭄패스 가맹점', '반곡지뷰', '전통차', '주민협동조합'],
    highlightBenefit: '머뭄패스 QR 결제 가능 · 전통 다과 세트 무료 증정',
    priceRange: '6,000원 ~ 22,000원',
    operatingHours: '09:30 ~ 19:30',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-wachon-03',
    name: '[샘플] 와촌 산채비빔밥 할매집',
    category: 'shop',
    region: '와촌면',
    address: '경북 경산시 와촌면 갓바위로 215 (샘플 주소)',
    lat: 35.9598,
    lng: 128.7362,
    summary: '팔공산 제철 산나물과 직접 담근 된장으로 차려내는 로컬 향토식당',
    description:
      '갓바위 등반객과 와촌면 숙박객에게 사랑받는 향토 밥상입니다. 머뭄패스 바우처 전액 사용이 가능합니다.',
    tags: ['머뭄패스 가맹점', '향토음식', '갓바위맛집', '로컬식재료'],
    highlightBenefit: '머뭄패스 QR 결제 가능 · 2인 이상 주문 시 도토리묵 서비스',
    priceRange: '11,000원 ~ 32,000원',
    operatingHours: '08:00 ~ 19:30',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-hayang-04',
    name: '[샘플] 하양 로컬푸드 직매장 & 베이커리',
    category: 'shop',
    region: '하양읍',
    address: '경북 경산시 하양읍 하양로 140 (샘플 주소)',
    lat: 35.9142,
    lng: 128.8235,
    summary: '경산 대추·복숭아·샤인머스캣 직거래 및 우리밀 대추빵 베이커리',
    description:
      '체류 여행객이 귀가 길에 경산 농특산물과 선물세트를 머뭄패스 잔여 바우처로 구매할 수 있는 직매장입니다.',
    tags: ['머뭄패스 가맹점', '농특산물', '대추빵', '선물세트'],
    highlightBenefit: '머뭄패스 QR 결제 가능 · 잔여 바우처 100원 단위 분할 결제',
    priceRange: '4,500원 ~ 45,000원',
    operatingHours: '09:00 ~ 20:00',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'shop-apryang-05',
    name: '[샘플] 압량 수제막걸리 양조장',
    category: 'shop',
    region: '압량읍',
    address: '경북 경산시 압량읍 부적길 38 (샘플 주소)',
    lat: 35.8276,
    lng: 128.7748,
    summary: '경산 쌀과 대추로 빚은 수제 탁주 시음 및 보틀샵',
    description:
      '압량읍 청년 양조가가 지역 농산물로 빚는 프리미엄 전통주 양조장입니다. 숙소 체크인 후 저녁 테이크아웃으로 인기가 높습니다.',
    tags: ['머뭄패스 가맹점', '전통주', '대추막걸리', '청년상점'],
    highlightBenefit: '머뭄패스 QR 결제 가능 · 시음 3종 무료 제공',
    priceRange: '8,000원 ~ 28,000원',
    operatingHours: '11:00 ~ 20:00 (월요일 휴무)',
    voucherEligible: true,
    isSampleData: true,
  },

  // 3. 지역 체험 (Sample Data — Voucher Partners)
  {
    id: 'exp-jain-01',
    name: '[샘플] 자인단오제 여원화관 만들기 체험',
    category: 'experience',
    region: '자인면',
    address: '경북 경산시 자인면 계정숲길 11 (샘플 주소)',
    lat: 35.8211,
    lng: 128.8271,
    summary: '국가무형유산 자인단오제의 상징 여원화관 공예 및 단오 이야기 투어',
    description:
      '지역 문화해설사와 함께 자인단오제와 한장군 설화를 듣고 미니 여원화관을 직접 제작해보는 가족·커플 체험 프로그램입니다.',
    tags: ['머뭄패스 체험', '자인단오제', '전통공예', '가족추천'],
    highlightBenefit: '머뭄패스 바우처 전액 결제 가능 · 숙박객 20% 우대',
    priceRange: '1인 15,000원 (샘플)',
    operatingHours: '10:30 / 14:00 / 16:00 (1일 3회)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'exp-wachon-02',
    name: '[샘플] 와촌 갓바위 새벽 숲길 힐링 트레킹',
    category: 'experience',
    region: '와촌면',
    address: '경북 경산시 와촌면 대한리 44 (샘플 주소)',
    lat: 35.9665,
    lng: 128.7318,
    summary: '로컬 숲해설가와 함께 걷는 팔공산 갓바위 일출·명상 트레킹',
    description:
      '와촌 빈집 숙박객 전용 새벽 힐링 프로그램으로, 숲 해설과 따뜻한 대추차 보온병 대여가 포함됩니다.',
    tags: ['머뭄패스 체험', '갓바위', '웰니스', '숲해설'],
    highlightBenefit: '머뭄패스 바우처 결제 가능 · 웰컴 대추차 제공',
    priceRange: '1인 18,000원 (샘플)',
    operatingHours: '06:00 ~ 09:00 (주말·예약제)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'exp-namsan-03',
    name: '[샘플] 남산 반곡지 필름카메라 출사 클래스',
    category: 'experience',
    region: '남산면',
    address: '경북 경산시 남산면 반곡리 201 (샘플 주소)',
    lat: 35.7905,
    lng: 128.8034,
    summary: '반곡지 왕버들 반영을 담는 1시간 스냅 촬영 & 필름 인화 체험',
    description:
      '지역 사진작가와 함께 반곡지 베스트 포토스팟을 돌며 아날로그 감성 사진을 남기는 체류형 체험입니다.',
    tags: ['머뭄패스 체험', '반곡지', '사진클래스', '청년작가'],
    highlightBenefit: '머뭄패스 바우처 결제 가능 · 엽서 2장 무료 인화',
    priceRange: '1인 20,000원 (샘플)',
    operatingHours: '08:00 / 16:00 (사전 예약)',
    voucherEligible: true,
    isSampleData: true,
  },
  {
    id: 'exp-apryang-04',
    name: '[샘플] 압량 삼성현 전통 다도·서예 체험',
    category: 'experience',
    region: '압량읍',
    address: '경북 경산시 압량읍 유곡길 15 (샘플 주소)',
    lat: 35.8225,
    lng: 128.7691,
    summary: '원효·설총·일연의 정신을 되새기는 다도 명상과 캘리그라피 부채 만들기',
    description:
      '삼성현 역사문화공원 방문과 연계해 조용한 한옥 사랑방에서 차를 마시며 나만의 문구를 붓글씨로 남기는 체험입니다.',
    tags: ['머뭄패스 체험', '삼성현', '다도', '서예'],
    highlightBenefit: '머뭄패스 바우처 결제 가능 · 수제 대추다식 증정',
    priceRange: '1인 15,000원 (샘플)',
    operatingHours: '11:00 ~ 17:00',
    voucherEligible: true,
    isSampleData: true,
  },

  // 4. 경산 대표 명소 (Real Gyeongsan Landmarks)
  {
    id: 'landmark-gatbawi',
    name: '팔공산 갓바위 (관봉석조여래좌상)',
    category: 'landmark',
    region: '와촌면',
    address: '경북 경산시 와촌면 갓바위로 699',
    lat: 35.9786,
    lng: 128.7279,
    summary: '보물 제431호, 한 가지 소원은 꼭 들어준다는 경산 대표 영험 명소',
    description:
      '와촌면 빈집 공유숙박과 연계하여 당일치기 참배객을 1박 2일 체류형 웰니스 여행객으로 전환하는 핵심 거점 명소입니다.',
    tags: ['경산 8경', '보물 제431호', '와촌면 거점', '스탬프 인증'],
    highlightBenefit: '머뭄패스 QR 스탬프 인증 시 와촌 가맹점 2,000원 추가 적립',
    priceRange: '입장 무료',
    operatingHours: '상시 개방',
    voucherEligible: false,
    isSampleData: false,
  },
  {
    id: 'landmark-bangokji',
    name: '반곡지 (왕버들 저수지)',
    category: 'landmark',
    region: '남산면',
    address: '경북 경산시 남산면 반곡리 246',
    lat: 35.7896,
    lng: 128.8049,
    summary: '수백 년 된 왕버들이 호수에 비치는 대한민국 대표 출사·산책 명소',
    description:
      '봄 복사꽃과 여름 신록, 가을 단풍이 어우러지는 남산면 대표 명소로, 인근 빈집 숙소와 필름 출사·찻집 코스를 형성합니다.',
    tags: ['경산 8경', '왕버들', '남산면 거점', '스탬프 인증'],
    highlightBenefit: '머뭄패스 QR 스탬프 인증 시 반곡지 찻집 음료 10% 추가 할인',
    priceRange: '입장 무료',
    operatingHours: '상시 개방',
    voucherEligible: false,
    isSampleData: false,
  },
  {
    id: 'landmark-samseonghyeon',
    name: '삼성현 역사문화공원',
    category: 'landmark',
    region: '남산면',
    address: '경북 경산시 남산면 삼성현공원로 59',
    lat: 35.8055,
    lng: 128.7916,
    summary: '경산 출신 세 성현(원효·설총·일연)의 업적을 기리는 역사문화 테마공원',
    description:
      '삼성현 역사문화관, 국궁장, 레일썰매장 등을 갖춘 가족 친화 거점으로 압량읍·남산면 빈집 숙박과 연계 시 체류 시간을 획기적으로 늘립니다.',
    tags: ['삼성현', '가족관광', '역사문화관', '스탬프 인증'],
    highlightBenefit: '머뭄패스 제시 시 역사문화관 기념 엽서 증정',
    priceRange: '공원 무료 / 전시관 일부 유료',
    operatingHours: '09:30 ~ 18:00 (월요일 휴관)',
    voucherEligible: false,
    isSampleData: false,
  },
  {
    id: 'landmark-jaindano',
    name: '자인단오제 전수교육관 · 계정숲',
    category: 'landmark',
    region: '자인면',
    address: '경북 경산시 자인면 계정길 7',
    lat: 35.8199,
    lng: 128.8262,
    summary: '국가무형유산 자인단오제의 본고장이자 천년 숲 계정숲 문화 거점',
    description:
      '자인면 원도심 빈집 숙박, 대추 로스터리, 여원화관 체험을 하나로 엮는 문화유산 체류 클러스터의 중심지입니다.',
    tags: ['국가무형유산', '자인단오제', '계정숲', '스탬프 인증'],
    highlightBenefit: '머뭄패스 제시 시 단오제 아카이브 전시 해설 무료',
    priceRange: '입장 무료',
    operatingHours: '09:00 ~ 18:00',
    voucherEligible: false,
    isSampleData: false,
  },
];

export const INITIAL_PASSES: StayPass[] = [
  {
    id: 'pass-demo-001',
    code: 'GS-STAY-2026-0418',
    holderName: '김경산 (시연 여행객)',
    stayPlaceId: 'stay-namsan-03',
    stayPlaceName: '[샘플] 남산 반곡지 버들마루',
    region: '남산면',
    checkIn: '2026-12-14',
    checkOut: '2026-12-16',
    nights: 2,
    initialBalance: 50000,
    balance: 32000,
    status: 'ACTIVE',
    issuedAt: '2026-12-14 10:15',
    stamps: ['반곡지 (왕버들 저수지)', '삼성현 역사문화공원'],
  },
  {
    id: 'pass-demo-002',
    code: 'GS-STAY-2026-0419',
    holderName: '이서연 (시연 여행객)',
    stayPlaceId: 'stay-jain-01',
    stayPlaceName: '[샘플] 자인 고택스테이 · 다온채',
    region: '자인면',
    checkIn: '2026-12-14',
    checkOut: '2026-12-15',
    nights: 1,
    initialBalance: 30000,
    balance: 18500,
    status: 'ACTIVE',
    issuedAt: '2026-12-14 11:40',
    stamps: ['자인단오제 전수교육관 · 계정숲'],
  },
];

export const INITIAL_TRANSACTIONS: PassTransaction[] = [
  {
    id: 'tx-101',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'stay-namsan-03',
    placeName: '[샘플] 남산 반곡지 버들마루 (2박 패스 발급)',
    category: 'lodging',
    region: '남산면',
    amount: 50000,
    timestamp: '2026-12-14 10:15',
    type: 'ISSUE',
  },
  {
    id: 'tx-102',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'shop-namsan-02',
    placeName: '[샘플] 반곡지 앞 찻집 연못',
    category: 'shop',
    region: '남산면',
    amount: 12000,
    timestamp: '2026-12-14 11:20',
    type: 'SPEND',
  },
  {
    id: 'tx-103',
    passCode: 'GS-STAY-2026-0418',
    placeId: 'shop-jain-01',
    placeName: '[샘플] 자인 대추방앗간 로스터리',
    category: 'shop',
    region: '자인면',
    amount: 6000,
    timestamp: '2026-12-14 13:05',
    type: 'SPEND',
  },
  {
    id: 'tx-104',
    passCode: 'GS-STAY-2026-0419',
    placeId: 'stay-jain-01',
    placeName: '[샘플] 자인 고택스테이 · 다온채 (1박 패스 발급)',
    category: 'lodging',
    region: '자인면',
    amount: 30000,
    timestamp: '2026-12-14 11:40',
    type: 'ISSUE',
  },
  {
    id: 'tx-105',
    passCode: 'GS-STAY-2026-0419',
    placeId: 'exp-jain-01',
    placeName: '[샘플] 자인단오제 여원화관 만들기 체험',
    category: 'experience',
    region: '자인면',
    amount: 11500,
    timestamp: '2026-12-14 13:45',
    type: 'SPEND',
  },
];

// Monthly contest demo metrics (sample data for Admin Dashboard)
export const MONTHLY_STATS_BASE: MonthlyMetric[] = [
  { month: '7월', visits: 640, passesUsed: 182, voucherSpendManwon: 495, occupancyRate: 61 },
  { month: '8월', visits: 890, passesUsed: 264, voucherSpendManwon: 730, occupancyRate: 74 },
  { month: '9월', visits: 1020, passesUsed: 315, voucherSpendManwon: 885, occupancyRate: 79 },
  { month: '10월', visits: 1340, passesUsed: 428, voucherSpendManwon: 1210, occupancyRate: 86 },
  { month: '11월', visits: 1180, passesUsed: 376, voucherSpendManwon: 1045, occupancyRate: 81 },
  { month: '12월(진행)', visits: 965, passesUsed: 318, voucherSpendManwon: 912, occupancyRate: 78 },
];

// Base voucher spend by partner shop/experience (sample data in KRW)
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
