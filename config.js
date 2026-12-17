/* =========================================================
   2026 나의 떡상 영수증 — config.js
   ---------------------------------------------------------
   수익화 슬롯만 모아둔 파일입니다. 여기 값만 바꾸면
   사이트를 다시 빌드하지 않고도 바로 수익화가 시작됩니다.

   1) AFFILIATE_ITEMS : 결과 유형별 추천 아이템
      - url 에 제휴(파트너스) 링크를 넣으면 그 링크로 나갑니다.
      - 비워두면 searchQuery 로 쿠팡 검색 링크를 자동 생성합니다.
   2) SUPPORT_LINK : 복채(후원) 링크 (토스/카카오페이/뷰티풀펀딩 등)
   3) ADSENSE_CLIENT / AD_SLOTS : 애드센스 승인 후 채우면 결과 하단에 광고가 붙습니다.
   ========================================================= */
window.RECEIPT_CONFIG = {

  /* --- 기본 정보 --- */
  SITE_URL: 'https://channe9079-lab.github.io/2026-receipt/',
  SITE_NAME: '2026 나의 떡상 영수증',

  /* --- 누적 발급 수 (서버 없이 계산하는 시각적 카운터) --- */
  COUNT_BASE: 128470,                    // 런칭 시점 기준값
  COUNT_LAUNCH: '2026-12-15T00:00:00+09:00',
  COUNT_GROWTH_PER_HOUR: 118,            // 시간당 증가 가정치

  /* --- 수익화: 결과 유형별 추천템 --- */
  AFFILIATE_ENABLED: true,
  SHOW_AFFILIATE_DISCLOSURE: true,       // 제휴 문구 표시 여부 (법정 고지)
  AFFILIATE_ITEMS: {
    TANGJIN: {
      title: '지갑 지킴이 미니 금고',
      desc: '현금·카드를 봉인하고 24시간 뒤에 여는 습관. 충동지출 30% 감소 기원.',
      searchQuery: '미니 금고',
      url: ''   // ← 제휴 링크를 넣으면 이 링크로 나갑니다
    },
    GATSAENG: {
      title: '2026 갓생 플래너 + 3색 형광펜 세트',
      desc: '계획은 예쁠수록 오래 갑니다. 올해는 진짜로 지켜보자.',
      searchQuery: '2026 다이어리 플래너',
      url: ''
    },
    NJOB: {
      title: '부업 아이디어 노트 (무지 노트 3권)',
      desc: '저장만 하던 아이디어를 오늘 딱 한 줄 적어보는 물건.',
      searchQuery: '무지 노트 3권 세트',
      url: ''
    },
    HILLING: {
      title: '극세사 담요 + 무드등 세트',
      desc: '집콕의 완성은 온도입니다. 이불 밖은 위험해요.',
      searchQuery: '극세사 담요 무드등',
      url: ''
    },
    INMAEK: {
      title: '숙취해소 스틱 + 2L 텀블러',
      desc: '3차까지 살아남은 당신을 위한 다음 날 대비 세트.',
      searchQuery: '숙취해소 스틱',
      url: ''
    },
    FOCUS: {
      title: '포모도로 타이머 (25분)',
      desc: '몰입 스위치를 손으로 누르는 물건. 벼락치기 말고 미리.',
      searchQuery: '포모도로 타이머',
      url: ''
    },
    JJANTECH: {
      title: '가계부 노트 + 적립금 정리 스티커',
      desc: '새는 돈 세 곳만 막아도 1년에 30만원이 남습니다.',
      searchQuery: '가계부 노트',
      url: ''
    },
    MIRUGI: {
      title: '책상 앞 5분 모래시계',
      desc: '"5분만"을 진짜 5분으로 만들어주는 작은 물건.',
      searchQuery: '모래시계 5분',
      url: ''
    },
    DEFAULT: {
      title: '2026 떡상 부적 스티커',
      desc: '책상 한쪽에 붙여두면 왠지 잘 될 것 같은 기분.',
      searchQuery: '부적 스티커',
      url: ''
    }
  },

  /* --- 수익화: 복채(후원) --- */
  SUPPORT_LINK: '',   // 예: 'https://toss.me/...'  (비우면 안내 모달이 뜹니다)
  SUPPORT_TITLE: '2026 대박 부적 복채 내기',
  SUPPORT_DESC: '떡상 기운 한 스푼 후원하기',

  /* --- 수익화: 애드센스 --- */
  ADSENSE_CLIENT: '',                 // 예: 'ca-pub-1234567890123456'
  AD_SLOTS: { result: '' }            // 예: { result: '1234567890' }
};
