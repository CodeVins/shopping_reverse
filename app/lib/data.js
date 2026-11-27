// All brands, products and copy here are fictional sample content.

export const SHOP = {
  name: 'ongyeol',
  ko: '온결',
  company: '(주)온결리빙',
};

export const TOP_NAV = [
  { label: 'Special Order', href: '/store/special-order/' },
  { label: 'Showcase', href: '/' },
  { label: 'Talks', href: '/' },
  { label: 'Journal', href: '/' },
];

export const CATEGORIES = [
  '베스트', '우먼', '맨', '리빙', '키친', '가전', '디지털', '뷰티', '푸드', '레저', '키즈', '티켓', '컬처', '그린',
];

export const BRANDS = [
  ['MOSSWELL', '모스웰'], ['HALDEN', '할든'], ['ORRIN', '오린'], ['PALE NOON', '페일눈'],
  ['KESTREL', '케스트럴'], ['BRUME', '브룸'], ['VELLA', '벨라'], ['TIDEMARK', '타이드마크'],
  ['LINDO', '린도'], ['SOFTFIELD', '소프트필드'], ['ARBOR', '아버'], ['MERI', '메리'],
  ['CALLA', '칼라'], ['NORTHWICK', '노스윅'], ['FENN', '펜'], ['ODELL', '오델'],
  ['SAGEBY', '세이지비'], ['LUMO', '루모'], ['WREN & CO', '렌앤코'], ['HOLM', '홈'],
];

// Earthy palettes for drawn placeholder pictures: [from, to, shape]
export const PALETTES = [
  ['#d9cbb6', '#b9a284', '#7c5f43'],
  ['#c8d3c4', '#93a690', '#3f5b46'],
  ['#e6d5cf', '#c9a79b', '#8d5545'],
  ['#d2d6dc', '#9aa3ad', '#4b5563'],
  ['#ead9b8', '#d1b07a', '#8a6a2f'],
  ['#d7cfe0', '#a99bb9', '#5d4d73'],
  ['#cfe0dc', '#8fb3aa', '#2f5d50'],
  ['#efe4d6', '#d8c3a8', '#a0724a'],
  ['#2f3a35', '#1f2723', '#c9b48a'],
  ['#e3ddd3', '#bfb4a3', '#5a5045'],
];

export const HEROES = [
  { title: '온결 위크', sub: '한 해 한 번, 가장 넉넉한 일주일\n알림 받고 먼저 만나보세요', pal: 8, shape: 'sun' },
  { title: 'Cold Edit', sub: '찬바람에 어울리는 겨울 옷장', pal: 3, shape: 'arch' },
  { title: 'Pantry Club', sub: '이달의 손이 가는 먹거리', pal: 4, shape: 'circle' },
  { title: 'Home Ritual', sub: '저녁을 바꾸는 작은 물건들', pal: 6, shape: 'arch' },
  { title: 'Gift Table', sub: '마음을 전하기 좋은 선물 모음', pal: 2, shape: 'circle' },
];

const TAGS = [['쿠폰', '무료배송'], ['무료배송'], ['쿠폰', '무료배송', '단독'], ['무료배송', '신상']];

const MODULE_SEEDS = [
  ['겨울을 함께할 가방', '가볍고 넉넉한 데일리 백을 이번 주 특별가로 소개해요.', ['울 토트백 브라운', '스퀘어 숄더백 블랙', '미니 크로스백 아이보리']],
  ['디자이너의 시선', '서로 다른 결을 가진 디자이너들이 함께 만든 겨울 컬렉션.', ['니트 바라클라바 그레이', '하이넥 패딩 점퍼', '울 블렌드 후드 자켓']],
  ['요즘 눈여겨볼 브랜드', '새롭게 입점한 브랜드의 첫 시즌을 먼저 만나보세요.', ['퍼 집업 재킷 카키', '레이어드 롱 스커트', '울 니트 머플러']],
  ['함께 만든 신발', '두 브랜드가 함께 다시 그린 겨울 부츠를 소개합니다.', ['스웨이드 앵클 부츠', '패딩 뮬 차콜']],
  ['오늘의 홈 카페', '아침을 여는 도구들로 커피 시간이 더 즐거워져요.', ['핸드드립 세트 화이트', '세라믹 머그 2P', '우드 트레이 오크']],
  ['포근한 하루 수건', '매일 닿는 것일수록 부드럽게, 데일리 타월 모음.', ['호텔 타월 4P 세트', '페이스 타월 2P', '배스 타월 샌드']],
  ['주방이 달라지는 순간', '실속 있는 키친 툴로 요리 시간이 가벼워져요.', ['원목 도마 라운드', '스테인리스 냄비 18cm', '실리콘 주걱 세트']],
  ['겨울 피부 루틴', '건조한 계절을 위한 보습 아이템을 모았어요.', ['리치 바디 크림 300ml', '립 밤 3종 세트', '핸드 크림 듀오']],
  ['캠핑 시즌 준비', '아웃도어에서도 편안한 장비를 골랐어요.', ['폴딩 체어 올리브', '보온 텀블러 500ml', '방수 피크닉 매트']],
  ['책상 위 작은 변화', '오래 머무는 자리를 위한 데스크 아이템.', ['무드 램프 베이지', '레더 데스크 매트', '알루미늄 펜 트레이']],
  ['아이와 함께 겨울', '포근하고 안전한 키즈 아이템을 모았어요.', ['키즈 플리스 점퍼', '니트 보닛 브라운', '방한 장갑 세트']],
  ['향으로 채우는 방', '공간의 분위기를 바꾸는 향 제품 모음.', ['캔들 220g 우드', '디퓨저 200ml', '룸 스프레이']],
  ['이번 주 가장 많이 찾은', '많은 분들이 담아둔 상품을 한곳에 모았어요.', ['캐시미어 니트 오트밀', '와이드 슬랙스 차콜', '울 코트 카멜']],
  ['따뜻한 한 끼', '간편하게 차리는 겨울 식탁을 제안해요.', ['수제 그래놀라 500g', '유기농 차 티백 20입', '꿀 선물 세트']],
  ['러닝을 다시 시작', '겨울 러닝에 필요한 기본 아이템.', ['경량 러닝 재킷', '기모 러닝 타이츠', '러닝 비니']],
  ['선물하기 좋은 가격', '부담 없는 가격대의 연말 선물 추천.', ['미니 향수 세트', '울 양말 3P', '포켓 다이어리']],
  ['오래 쓰는 가구', '한 번 들이면 오래 함께할 가구를 골랐어요.', ['오크 사이드 테이블', '패브릭 라운지 체어', '월넛 선반']],
  ['겨울 니트 모음', '촘촘하게 짜인 니트로 따뜻하게.', ['라운드 니트 크림', '케이블 카디건 그린', '터틀넥 니트 블랙']],
  ['작은 사치, 디저트', '주말을 달콤하게 만드는 디저트 셀렉션.', ['버터 쿠키 박스', '초콜릿 바 6종', '밤 양갱 세트']],
  ['소리를 고르는 일', '공간에 맞는 오디오 기기를 소개해요.', ['블루투스 스피커 샌드', '무선 이어폰 화이트', '턴테이블 오크']],
  ['반려 생활', '반려동물과 함께하는 일상 아이템.', ['쿠션 방석 그레이', '산책 리드줄 세트', '세라믹 식기']],
  ['연말 파티 준비', '테이블을 채울 파티 아이템.', ['글라스 와인잔 2P', '린넨 테이블 러너', '캔들 홀더 골드']],
  ['출근길 아우터', '매일 입기 좋은 아우터를 골랐어요.', ['싱글 코트 그레이', '숏 패딩 블랙', '퀼팅 베스트 카키']],
  ['욕실을 정돈하는 법', '깔끔한 욕실을 위한 정리 아이템.', ['디스펜서 세트', '규조토 발매트', '칫솔 홀더']],
];

function priceOf(i, j) {
  const base = 12000 + ((i * 37 + j * 53) % 40) * 4300;
  return Math.round(base / 100) * 100;
}

export const MODULES = MODULE_SEEDS.map(([title, desc, names], i) => {
  const brand = BRANDS[(i * 3) % BRANDS.length];
  return {
    id: `m${i}`,
    title,
    desc,
    pal: i % PALETTES.length,
    products: names.map((name, j) => {
      const sale = (i + j) % 4 === 3 ? 0 : [12, 20, 33, 15, 26, 30][(i + j) % 6];
      const price = priceOf(i, j);
      return {
        id: `p${i}-${j}`,
        brand: brand[1],
        name,
        sale,
        price,
        tags: TAGS[(i + j) % TAGS.length],
        likes: ((i * 7 + j * 13) % 90) + 3,
        pal: (i + j + 3) % PALETTES.length,
      };
    }),
  };
});

export const ALL_PRODUCTS = MODULES.flatMap((m) => m.products);

export const BRAND_CARDS = Array.from({ length: 32 }, (_, i) => ({
  id: `b${i}`,
  en: BRANDS[(i + 1) % BRANDS.length][0],
  ko: BRANDS[(i + 1) % BRANDS.length][1],
  pal: (i * 3 + 1) % PALETTES.length,
  shape: ['arch', 'circle', 'sun', 'stripe'][i % 4],
}));

const SO_TITLES = [
  ['풀그레인 레더 토트', '부드러운 소가죽으로 만든 데일리 토트, 단독 혜택'],
  ['클래식 숄더백', '각 잡힌 실루엣의 스퀘어 숄더백 단독가'],
  ['가벼운 캐시미어 니트', '깃털처럼 가벼운 캐시미어 라인 첫 공개'],
  ['데일리 울 코트', '매일 입기 좋은 핸드메이드 울 코트'],
  ['겨울 감성 패딩', '가볍고 따뜻한 숏 패딩 특별 구성'],
  ['따뜻한 머플러', '촘촘한 울 머플러 2종 세트 혜택'],
  ['리빙 오브제 컬렉션', '공간에 결을 더하는 세라믹 오브제'],
  ['홈 패브릭 위크', '침구와 쿠션 커버 시즌 특가'],
  ['러너를 위한 신발', '겨울 러닝화 신규 컬러 선공개'],
  ['스킨 케어 루틴', '보습 라인 대용량 구성 단독'],
];

export const SPECIAL_ORDERS = Array.from({ length: 48 }, (_, i) => {
  const [title, desc] = SO_TITLES[i % SO_TITLES.length];
  const b = BRANDS[(i * 5 + 2) % BRANDS.length];
  const off = ['~15%', '36%', '10+15%', '25%', '~20%', '30%'][i % 6];
  const startDay = 26 - (i % 3);
  const endDay = 1 + ((i * 4) % 14);
  return {
    id: `so${i}`,
    brand: b[0],
    off,
    title,
    desc,
    pal: (i * 7 + 2) % PALETTES.length,
    shape: ['arch', 'circle', 'stripe', 'sun'][i % 4],
    period: `2026.11.${startDay}. ~ 12.${String(endDay).padStart(2, '0')}.`,
    progress: 0.1 + ((i * 17) % 70) / 100,
  };
});

export const FOOTER_COLUMNS = [
  { title: 'NOTICE', wide: true, items: ['[공지] 당일 출고 서비스 오픈 안내', '[공지] 일부 카드 포인트 결제 종료 안내', '[공지] 통합 회원 이용약관 개정 안내(12/10 시행)', '[공지] 간편결제 서비스 점검 안내', '[공지] 연말 배송 일정 안내'] },
  { title: 'ABOUT US', items: ['회사 소개', '채용', '멤버십 혜택'] },
  { title: 'MY ORDER', items: ['주문 배송', '취소/교환/반품', '리뷰 내역', '증빙서류 발급'] },
  { title: 'MY ACCOUNT', items: ['회원정보 수정', '멤버십 등급', '적립금', '쿠폰'] },
  { title: 'HELP', items: ['입점 및 제휴 문의', '상품 Q&A', '공지사항', '고객의 소리'] },
];

export const BUSINESS = [
  ['대표', '김온결'],
  ['사업자등록번호', '000-00-00000'],
  ['주소', '서울특별시 어느구 샘플로 12, 3층'],
  ['전화번호', '0000-0000'],
  ['이메일', 'help@example.com'],
  ['통신판매업신고', '2026-샘플-0000'],
  ['호스팅서비스', SHOP.company],
];

export function won(n) {
  return n.toLocaleString('ko-KR');
}

export function salePrice(p) {
  return Math.round((p.price * (100 - p.sale)) / 100 / 10) * 10;
}

export function likeLabel(n) {
  if (n >= 10) return `${(n / 10).toFixed(1)}천`;
  return `${n * 37}`;
}
