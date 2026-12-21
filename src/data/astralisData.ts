export interface NavItem {
  label: string;
  href: string;
}

export interface CoreValue {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'blur_on' | 'travel_explore' | 'spatial_audio';
}

export interface LineupProgram {
  id: string;
  kicker: string;
  title: string;
  description: string;
  distance: string;
  mode: string;
  image: string;
  alt: string;
  duration: string;
  schedule: string[];
  detailSummary: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
}

export interface ObservatorySite {
  id: 'seoul' | 'gyeonggi' | 'busan';
  tabLabel: string;
  kicker: string;
  title: string;
  description: string;
  address: string;
  domain: string;
  coverage: string;
  domeSpec: string;
  facilities: string;
  hours: string;
}

export interface KeyMetric {
  value: string;
  title: string;
  subtitle: string;
}

export type GalleryCategory = 'all' | 'architecture' | 'dome' | 'deepspace';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: string;
  tag: string;
  alt: string;
  image: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalDoc {
  id: 'terms' | 'privacy';
  title: string;
  updatedAt: string;
  sections: { heading: string; body: string }[];
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCdQ5vcCVsZl6SdP01ScYRQR_bUhhZxYzmsQR4fQha6m1-RXrKDm7ZPT8xZOv6w9VGpVsQ7dAxmboaRHbK36VMI7AlMBYl8FsD2J4WNf0Tk-j7WsiKxII_D4CIJTcD9lYkn7yvbc0V7zui-hKvwlnFcgDomJ9d_63Ld7xZc_Ir_iyI9q4QjMB9Vn4CAl6sUvC4voq0c3dW95hWd-WGqIJ2KGmldRrPzUu_vBy-8IXD0IDMWaTGNYn-dsaHY';

export const HIGHLIGHT_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAKT8-4Hd6_UhHRFQBCHf9Qtuxg1K7GMVwejj4lwKs7M9ZNzLPElw6p-vzAOuXpo5JwiPSkmlDdOcIFZ1Is2KprbfcJbsW_18ZoyTPUVmcd_tpOGmShqbxV_NfAMhwUZ_THlPYmiM9w4Hy8-sOyoWztoEhJKpxC0OXaPX3LzFww9-JjQ-ZnVM-42V9CxchnuYsZJ4Z05oGVKn-djZM93BqvR-kCeBl85isNkiVW2O9uJ54bQQVphQqKnExsc4ls';

export const NAV_ITEMS: NavItem[] = [
  { label: '핵심 가치', href: '#values' },
  { label: '콘텐츠 라인업', href: '#lineup' },
  { label: '딥스페이스 기술', href: '#highlight' },
  { label: '전국 관측소', href: '#sites' },
  { label: '갤러리', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'projection',
    title: '초고해상도 투영',
    subtitle: 'ULTRA PROJECTION',
    description:
      '8K 3D 레이저 투영 시스템을 통해 수백만 개의 항성과 미세한 성운의 입자까지 왜곡 없이 선명하게 재현합니다.',
    icon: 'blur_on',
  },
  {
    id: 'observation',
    title: '딥스페이스 관측',
    subtitle: 'DEEP SPACE OBSERVATION',
    description:
      '수십억 광년 너머 원시 은하단과 심우주 구조를 실시간 천문 데이터베이스와 연동해 입체적으로 탐색합니다.',
    icon: 'travel_explore',
  },
  {
    id: 'sound',
    title: '몰입형 음향',
    subtitle: 'IMMERSIVE COSMIC SOUND',
    description:
      '360도 입체 음향 시스템과 저주파 진동 사운드가 우주의 고요한 파동과 중력파의 울림을 온몸으로 전달합니다.',
    icon: 'spatial_audio',
  },
];

export const LINEUP_PROGRAMS: LineupProgram[] = [
  {
    id: 'solar-system',
    kicker: 'SOLAR SYSTEM',
    title: '딥 스페이스 태양계',
    description: '행성과 태양의 궤도를 실시간 라이브로 관측하며 태양계 경계를 비행합니다.',
    distance: '4.5B km',
    mode: 'Orbit · Live 8K',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDoZ8mUG2N7gLv3xk3ogOP4vzbn5cjSLTpmFywWtLUFi1YoIR_tnj7T8My67Qz0PnX2i2vdx6PH51nJHMIkuCZq760vpPSFCayiVAlzPqV7Y8ldmYrsrwS__mQj32Vl6VeqsMatINGTKfkHjnHPiBjRbOtH8XEHZM2WGp0QbJ1bw_ibzYQbcWvjvGFJeqZzDLasZDxQchYDGeS_0wsEW4M7bPDY4WujlqRUpJYappeZVswLVHfGi76eATdb351BHA',
    alt: '딥 스페이스 태양계 궤도 시뮬레이션',
    duration: '55분 (상영 40분 + 라이브 해설 15분)',
    schedule: ['10:30', '13:30', '16:30'],
    detailSummary:
      '태양의 코로나 방출 데이터와 8개 행성 및 카이퍼 벨트의 최신 공전 궤도를 실시간 연동해 우주선 시점으로 유영합니다.',
  },
  {
    id: 'galaxy-clusters',
    kicker: 'GALAXY CLUSTERS',
    title: '은하단 탐사',
    description: '수천 개의 은하가 거대한 중력 필라멘트로 얽힌 우주 거대 구조를 체험합니다.',
    distance: '2.4B ly',
    mode: 'Supercluster · JWST',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDm96FzOrD-plAGHD2ITfGSkym7WLsDB16OgJlOlS0dXq5cbYthGXKX-dcOLseO2WMx2unKtEzKlCu8wx8rPf36pwmHbwCZ6Sso86yJ0FhGjndNe_XfUedkrvpGvpa475DrNbpBPuYEgoy7RZh3SvshqVCTcL9CzmtBNzlSm1tjbqa7YYUmAXGtSj01-R4ibdjKk1qbxlmtEjN3KoEvb7Ws_8HhRd5QzVbnX8letTOu-JNAnk0Dj4vPbiQBDrvUCyu6mQ',
    alt: '수천 개의 은하가 얽힌 은하단',
    duration: '55분 (상영 40분 + 라이브 해설 15분)',
    schedule: ['11:30', '14:30', '18:00'],
    detailSummary:
      '제임스 웹 우주 망원경의 심우주 적외선 관측 자료를 바탕으로 수억 광년 규모의 암흑 물질 필라멘트와 원시 은하 충돌을 재현합니다.',
  },
  {
    id: 'globular-cluster',
    kicker: 'GLOBULAR CLUSTERS',
    title: '구상성단',
    description: '수십만 개의 고대 항성이 구형으로 밀집해 빛나는 성단의 장관을 감상합니다.',
    distance: '25,000 ly',
    mode: '300K Stars · Optical',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAFV0aDhG_wjR14eQp1BvhxhuyTutnITS7infVHrqHhbSeNwPDDvaIfl-DMlWhQ5sJ4gFB3_xjk0qZlYI4jHoa-HU5yMzmzza9NChOvIQWkdJeEwc8Zazec_UmLmk7X76grkUgFQNK0Qflvu-ljvRS0L0gjJCHM4F15GZnFx4bj-4FfZeXLm36oN5GHQAD4jpYki0GQMcNPxhw03j_VJJcocC-HsgzgVrHA9h4Uzh4NG23nFtkNgGGC7pMfa6JcLLQiaSs',
    alt: '수십만 개의 별이 밀집한 구상성단',
    duration: '55분 (상영 40분 + 라이브 해설 15분)',
    schedule: ['12:30', '15:30', '19:00'],
    detailSummary:
      'M13과 오메가 센타우리의 실제 항성 분포 데이터를 3D 입자 엔진으로 시각화하여 별빛의 바다 중심부를 통과하는 경험을 선사합니다.',
  },
  {
    id: 'black-hole',
    kicker: 'EVENT HORIZON',
    title: '심연의 블랙홀',
    description: '강착 원반의 빛과 중력 렌즈가 만들어내는 극한의 시공간 굴곡 시뮬레이션.',
    distance: '55M ly',
    mode: 'Horizon · Relativistic',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFP7MYxNwPkE1hy28jFkpLy1dGaK5HxltHMcuuMdLcptBxvF00I_i-OIGnDeIQaujbBS8ttgj4mmdtXfXWbQ-_8c8apFKQZaEWoaARIDZFH0EfETjAzyXWa8AOzRCfsTM_OQwCksymSPOpvy38n_vGOfZPcerOExP6_9EPA50sMhRuJ2_q-q5ajZhWs13_GWhnAdD2OVZbhymar7paUjNmslcR74JszzZlyfTEtptJoL-ZiX70MKPCqP8C3A',
    alt: '심연의 블랙홀 사건의 지평선 시뮬레이션',
    duration: '55분 (상영 40분 + 라이브 해설 15분)',
    schedule: ['14:00', '17:00', '20:00'],
    detailSummary:
      '일반 상대성 이론 방정식에 기반한 실시간 레이트레이싱으로 중력 렌즈 효과, 시간 지연, 제트 방출 현상을 정밀하게 구현했습니다.',
  },
];

export const HIGHLIGHT_METRICS: HighlightMetric[] = [
  { value: '8K Laser', label: '듀얼 레이저 광학 투영' },
  { value: '120 Hz', label: '초저지연 실시간 렌더링' },
  { value: '0.02"', label: '초정밀 각분해능 데이터' },
  { value: '360° × 180°', label: '완전 구형 시야각 커버' },
];

export const OBSERVATORY_SITES: ObservatorySite[] = [
  {
    id: 'seoul',
    tabLabel: '서울 남산 본관',
    kicker: 'FLAGSHIP DOME · SEOUL',
    title: '아스트랄리스 서울 남산 본관',
    description:
      '직경 25m의 국내 최대 8K 레이저 돔과 제임스 웹 실시간 데이터 연동 라운지를 갖춘 플래그십 천문대입니다.',
    address: '서울특별시 중구 남산공원길 105',
    domain: 'seoul.astralis.kr',
    coverage: '13.8B ly',
    domeSpec: '25m · 154석',
    facilities: '8K 듀얼 레이저 투영기, 360° 돌비 애트모스 음향, 600mm 반사망원경',
    hours: '매일 10:00 – 21:30',
  },
  {
    id: 'gyeonggi',
    tabLabel: '경기 과천 천문관',
    kicker: 'DEEP SKY RESEARCH · GYEONGGI',
    title: '아스트랄리스 경기 과천 천문관',
    description:
      '청계산 자락의 어두운 밤하늘과 전파 망원경 관측 실습실이 결합된 체험형 천체 연구 센터입니다.',
    address: '경기도 과천시 상하벌로 110',
    domain: 'gwacheon.astralis.kr',
    coverage: '9.2B ly',
    domeSpec: '20m · 120석',
    facilities: '태양 관측 전용 H-alpha 필터, 키즈 인터랙티브 돔, 야외 보조 관측 데크',
    hours: '매일 10:00 – 20:30',
  },
  {
    id: 'busan',
    tabLabel: '부산 해운대 관측소',
    kicker: 'HORIZON OBSERVATORY · BUSAN',
    title: '아스트랄리스 부산 해운대 관측소',
    description:
      '남해 수평선 위로 떠오르는 남반구 경계 별자리와 은하수 중심부를 조망하는 해안형 플라네타리움입니다.',
    address: '부산광역시 해운대구 달맞이길 190',
    domain: 'busan.astralis.kr',
    coverage: '11.5B ly',
    domeSpec: '18m · 108석',
    facilities: '파노라마 오션뷰 라운지, 리클라이닝 무중력 좌석, 계절별 성운 라이브 투영',
    hours: '매일 10:30 – 22:00',
  },
];

export const KEY_METRICS: KeyMetric[] = [
  { value: '150+', title: '최대 동시 관람 인원', subtitle: 'CAPACITY' },
  { value: '365Days', title: '연중무휴 관측 가능 일정', subtitle: 'AVAILABLE DAYS' },
  { value: '4 Seasons', title: '사계절 별자리 특화 프로그램', subtitle: 'SEASONAL SHOWS' },
  { value: '13.8B ly', title: '관측 가능 우주 한계 거리', subtitle: 'OBSERVATION LIMIT' },
];

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'architecture', label: '외관 Architecture' },
  { id: 'dome', label: '돔 실내 360°' },
  { id: 'deepspace', label: '장비 & 딥스페이스' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'arch-1',
    category: 'architecture',
    title: '티타늄 돔 외관 아키텍처',
    tag: 'ARCHITECTURE',
    alt: '미래지향적 티타늄 플라네타리움 외관',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCiDJIhAqYX8MOxsG58kd9anc2PaFYWnzWiYdWI5lqm9FMWIVyMmUlpjVjoqhKakgopWoTxwPxg3k3NMETBXoAobfuxQkWEPN7_lVi3LcjdK-zdz_Vbr586-ArCeBDVFeUX3wYirRBDuY89ukmcQyzYlehpgdC1DdRau46lpAwE6w783xkd-veESgcbcCK4fTTKU2ppNG0bWDX-RV0ZPKYIZFURSeB5ZcNnAzpb_JqPKEpwiXHagtgsDNQ3ONPPvA',
    description: '빛 공해를 최소화하고 밤하늘의 곡선을 닮은 이중 곡면 티타늄 쉘 구조의 본관 외관입니다.',
  },
  {
    id: 'dome-1',
    category: 'dome',
    title: '360° 이머시브 돔 시어터',
    tag: '360° VIEW',
    alt: '돔 실내 360도 전경 및 리클라이닝 좌석',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAPHMbqSqUCHq5OytthrNaTTjK5f7HDRX2BEjajYpPVpFEvfZFXa_kmnAowTgyH1D8QIOpc9yODsC5AlGbLaJOquaxhtFsCP1ubkAjv_3J02vkXtZT1IyXMaTa0MOEd_WMmoABmSrQ7KVRc0hrVeh3xA5oQ0WSWNL2Pk9vOa2bO9uAfoqm0N9jyv_DkB_W2U7PB6vbM7brJyhM20fjEgi0B5dln4Am0fl-gUQtcplCxYD-nfhGnwj0Cglle',
    description: '전 좌석 리클라이닝 무중력 각도 조절과 이음새 없는 마이크로 퍼포레이션 스크린으로 완성된 돔 내부입니다.',
  },
  {
    id: 'optics-1',
    category: 'deepspace',
    title: '8K 레이저 광학 투영 렌즈',
    tag: 'OPTICS',
    alt: '8K 레이저 광학 투영기 디테일',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC0iCmUi7ddd_PaQnEkthqpSjJ4HDiCbfH16TPEdqmbI0HcHtkgFOHOXf03gF6J6kHis8scAy2XRUhOO0wKO-hGoRcgkw9HhqbRtNlIhWWv_bIJsuV5MnXhS_eyhFavUEXHpUijsSCaKZXhADsvddESY-MBQhCThPei-iqtZxHOAoiFn3cRMWLxS3r0FwK5uWQsEvpVJVeY4EsjM1Fu7wFdtHwr6mKog-HlFmnu1m62oMFLCNj4gQv9b7VYB87te4Gi9g',
    description: '초광각 어안 렌즈와 RGB 레이저 광원을 결합해 1,000,000:1 명암비의 별빛을 투사합니다.',
  },
  {
    id: 'cluster-1',
    category: 'deepspace',
    title: '원시 은하단 딥필드 관측',
    tag: 'DEEP SPACE',
    alt: '딥스페이스 은하단 적외선 관측 샷',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDm96FzOrD-plAGHD2ITfGSkym7WLsDB16OgJlOlS0dXq5cbYthGXKX-dcOLseO2WMx2unKtEzKlCu8wx8rPf36pwmHbwCZ6Sso86yJ0FhGjndNe_XfUedkrvpGvpa475DrNbpBPuYEgoy7RZh3SvshqVCTcL9CzmtBNzlSm1tjbqa7YYUmAXGtSj01-R4ibdjKk1qbxlmtEjN3KoEvb7Ws_8HhRd5QzVbnX8letTOu-JNAnk0Dj4vPbiQBDrvUCyu6mQ',
    description: '수십억 광년 거리의 은하들이 만들어내는 중력 렌즈 아크를 고감도 적외선 스펙트럼으로 시각화했습니다.',
  },
  {
    id: 'blackhole-1',
    category: 'deepspace',
    title: '초대질량 블랙홀 강착 원반',
    tag: 'SIMULATION',
    alt: '사건의 지평선 중력 렌즈 샷',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFP7MYxNwPkE1hy28jFkpLy1dGaK5HxltHMcuuMdLcptBxvF00I_i-OIGnDeIQaujbBS8ttgj4mmdtXfXWbQ-_8c8apFKQZaEWoaARIDZFH0EfETjAzyXWa8AOzRCfsTM_OQwCksymSPOpvy38n_vGOfZPcerOExP6_9EPA50sMhRuJ2_q-q5ajZhWs13_GWhnAdD2OVZbhymar7paUjNmslcR74JszzZlyfTEtptJoL-ZiX70MKPCqP8C3A',
    description: '상대론적 도플러 효과와 시공간 왜곡을 실시간으로 계산해 구현한 사건의 지평선 시뮬레이션 장면입니다.',
  },
  {
    id: 'dome-live-1',
    category: 'dome',
    title: 'JWST 성운 실시간 투영',
    tag: 'DOME LIVE',
    alt: '실시간 성운 투영 돔 내부',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAKT8-4Hd6_UhHRFQBCHf9Qtuxg1K7GMVwejj4lwKs7M9ZNzLPElw6p-vzAOuXpo5JwiPSkmlDdOcIFZ1Is2KprbfcJbsW_18ZoyTPUVmcd_tpOGmShqbxV_NfAMhwUZ_THlPYmiM9w4Hy8-sOyoWztoEhJKpxC0OXaPX3LzFww9-JjQ-ZnVM-42V9CxchnuYsZJ4Z05oGVKn-djZM93BqvR-kCeBl85isNkiVW2O9uJ54bQQVphQqKnExsc4ls',
    description: '제임스 웹 우주 망원경의 최신 관측 데이터가 실시간으로 360도 돔 스크린에 펼쳐지는 라이브 세션입니다.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'walk-in',
    question: '관람 예약은 당일 현장 구매가 가능한가요?',
    answer:
      '쾌적한 돔 관람 환경을 위해 온라인 사전 예약을 우선으로 운영하고 있습니다. 다만 회차별 잔여 좌석이 남아있는 경우에 한해 각 관측소 1층 발권 데스크에서 상영 20분 전까지 당일 현장 구매가 가능합니다.',
  },
  {
    id: 'kids-group',
    question: '어린이 및 단체 관람을 위한 전용 프로그램이 있나요?',
    answer:
      "네, 초등학생 및 가족 단위 관람객을 위한 스토리텔링형 '키즈 코스모스 탐험' 프로그램과 학교·기업·연구기관 등 20인 이상 단체를 위한 전문 천문학자 라이브 해설 세션을 별도로 운영하고 있습니다.",
  },
  {
    id: 'accessibility',
    question: '휠체어 리프트 등 교통약자 편의시설이 갖춰져 있나요?',
    answer:
      '모든 아스트랄리스 관측소는 전 구역 배리어프리(Barrier-Free) 설계가 적용되어 있습니다. 엘리베이터, 휠체어 전용 리프트, 돔 내 휠체어 전용 관람석, 점자 안내판 및 수어 해설 시스템을 완비하고 있습니다.',
  },
  {
    id: 'duration',
    question: '우주 탐험 프로그램의 전체 소요 시간은 얼마나 되나요?',
    answer:
      '정규 8K 돔 상영(40분)과 천문학자의 실시간 밤하늘 해설(15분)을 포함해 총 55분간 진행됩니다. 야간 천체 망원경 실관측 패키지의 경우 옥상 관측실 체험 30분이 추가되어 약 85분이 소요됩니다.',
  },
];

export const LOCATION_OPTIONS = [
  { value: 'seoul', label: '서울 남산 본관' },
  { value: 'gyeonggi', label: '경기 과천 천문관' },
  { value: 'busan', label: '부산 해운대 관측소' },
  { value: 'daejeon', label: '대전 대덕 천문관' },
];

export const LEGAL_DOCS: Record<'terms' | 'privacy', LegalDoc> = {
  terms: {
    id: 'terms',
    title: '이용약관',
    updatedAt: '2026.01.15',
    sections: [
      {
        heading: '제1조 (목적)',
        body: '본 약관은 (주)아스트랄리스 스페이스가 운영하는 플라네타리움 관람 예약, 프로그램 안내 및 관련 서비스의 이용 조건과 절차를 규정합니다.',
      },
      {
        heading: '제2조 (예약 및 취소)',
        body: '사전 예약은 상영 24시간 전까지 무료 변경·취소가 가능하며, 기상 악화로 야간 실관측 패키지가 취소될 경우 전액 환불 또는 실내 8K 돔 특별 프로그램으로 대체됩니다.',
      },
      {
        heading: '제3조 (관람 에티켓)',
        body: '어두운 돔 환경에서의 시야 보호를 위해 상영 중 플래시 촬영과 발광 전자기기 사용은 제한됩니다.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: '개인정보처리방침',
    updatedAt: '2026.01.15',
    sections: [
      {
        heading: '수집 항목 및 목적',
        body: '관람 예약 및 프라이빗 투어 안내를 위해 성명, 연락처, 이메일, 희망 관측소 정보를 최소한으로 수집합니다.',
      },
      {
        heading: '보관 및 파기',
        body: '현재 웹 앱에서 접수된 문의 내역은 사용자의 브라우저 로컬 저장소에만 임시 기록되며, 외부 서버로 전송되지 않습니다.',
      },
      {
        heading: '문의처',
        body: '개인정보 관련 문의는 concierge@astralis.kr 또는 대표번호 1588-0812로 연락해 주시기 바랍니다.',
      },
    ],
  },
};
