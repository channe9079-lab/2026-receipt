/* =========================================================
   2026 나의 떡상 영수증 — app.js
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.RECEIPT_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };

  /* ============================================================
     1. 결과 유형 데이터
     ============================================================ */
  var TYPES = {
    TANGJIN: {
      id: 'TANGJIN',
      emoji: '💸',
      name: '도파민 과다 지출형 탕진러',
      short: '탕진러',
      color: '#FF6B3D',
      tagline: '“이건 다 나를 위한 투자야” — 통장은 시처럼 짧고, 명세서는 소설처럼 길다',
      desc: '카드값 명세서를 열 때마다 심장이 두근거리지만, 후회는 짧다. 그건 다 나를 위한 투자였으니까. 2026년에도 지갑은 열려 있고, 심장은 벌써 다음 결제를 기다린다.',
      keywords: ['즉시지출', '새벽배달', '카드값폭탄'],
      baseProb: 88.7,
      best: 'INMAEK',
      avoid: 'JJANTECH',
      rx: '결제 버튼 앞에서 3초만 멈춰라. 장바구니에 24시간 넣어두면 절반은 안 산다. 통장에 ‘손대면 안 되는 3만원’을 만들어라.',
      forecast: '2026년 2월, 충동구매한 물건 중 하나가 뜻밖의 부수입이 됩니다.',
      items: [
        { n: '3초 지름신 강림', q: '47회', a: 128000 },
        { n: '새벽 배달 각', q: '23회', a: 46500 },
        { n: '구독료 자동결제', q: '7건', a: 88900 }
      ]
    },
    GATSAENG: {
      id: 'GATSAENG',
      emoji: '🌅',
      name: '새벽 2시 갓생 계획왕',
      short: '계획왕',
      color: '#FFC93D',
      tagline: '“내일의 나를 위해 오늘의 내가 새벽까지 준비한다” — 계획표는 언제나 완벽하다',
      desc: '새벽 2시, 남들 잘 때 나는 ‘내일의 갓생 루틴’을 검색한다. 플래너는 늘 새것이고 색펜은 12색이다. 문제는 그 계획이 시작되는 시각이 언제나 ‘내일’이라는 것.',
      keywords: ['갓생루틴', '새벽2시', '계획왕'],
      baseProb: 91.2,
      best: 'FOCUS',
      avoid: 'HILLING',
      rx: '계획 10개 중 1개만 남겨라. 그 1개를 오늘 30분 안에 끝내면 오늘은 성공이다. 형광펜은 3색이면 충분하다.',
      forecast: '2026년 4월, 계획표에 적어둔 그 일이 실제로 이루어집니다. 딱 하나만.',
      items: [
        { n: '갓생 루틴 영상 시청', q: '128편', a: 0 },
        { n: '플래너·형광펜 세트', q: '6개', a: 34000 },
        { n: '아침 5시 알람 스누즈', q: '214회', a: 0 }
      ]
    },
    NJOB: {
      id: 'NJOB',
      emoji: '🐜',
      name: '은은한 광기의 N잡 꿈나무',
      short: 'N잡 꿈나무',
      color: '#7AD0FF',
      tagline: '“저장은 수익이 아니다” — 그런데 오늘도 공고 47개를 저장했다',
      desc: '부업 공고 47개 저장, 부수입 아이디어 노트 3권, 아직 수익 0원. 남들이 넷플릭스 볼 때 나는 ‘월 300 부수입’ 영상을 본다. 언젠가 터질 광기를 조용히 모으는 중.',
      keywords: ['N잡', '스크랩부자', '월300꿈'],
      baseProb: 84.3,
      best: 'GATSAENG',
      avoid: 'HILLING',
      rx: '저장한 47개 중 1개만 골라 오늘 지원해라. 첫 100원이 100만원보다 중요하다. 공고 저장은 수익이 아니다.',
      forecast: '2026년 5월, 첫 부수입 1만원이 통장에 찍힙니다. 그게 시작입니다.',
      items: [
        { n: '부업 공고 스크랩', q: '47건', a: 0 },
        { n: '부수입 아이디어 메모', q: '92개', a: 0 },
        { n: 'N잡 강의 결제', q: '3개', a: 176000 }
      ]
    },
    HILLING: {
      id: 'HILLING',
      emoji: '🛋️',
      name: '평화주의 집콕 힐링러',
      short: '힐링러',
      color: '#9FE08A',
      tagline: '“세상아 미안하지만 내 이불이 더 소중해” — 무계획이 계획인 사람',
      desc: '약속은 미안하지만 취소했고, 이불은 나를 배신하지 않았다. 세상이 바쁠수록 내 방은 더 평화롭다. 올해도 멘탈은 전국구 1위, 활동량은 반올림하면 0.',
      keywords: ['집콕', '무계획', '멘탈평화'],
      baseProb: 90.6,
      best: 'MIRUGI',
      avoid: 'INMAEK',
      rx: '일주일에 딱 한 번, 이불 밖 30분. 목적지는 필요 없다. 문을 나서는 순간이 오늘의 떡상이다.',
      forecast: '2026년 6월, 집에서 시작한 취미가 누군가에게 돈이 됩니다.',
      items: [
        { n: '집콕 배달 주문', q: '61회', a: 412000 },
        { n: '정주행 시청', q: '388시간', a: 39000 },
        { n: '취소한 약속', q: '19건', a: 0 }
      ]
    },
    INMAEK: {
      id: 'INMAEK',
      emoji: '🥂',
      name: '인맥 부자 프로 참석러',
      short: '참석러',
      color: '#FF9ECD',
      tagline: '“초대가 없으면 내가 판다” — 단톡방 27개, 생일 아는 사람 82명',
      desc: '오늘 8시 술 한잔이면 이미 옷을 갈아입고 있다. 3차까지 살아남는 체력은 타고났고, 집에 돌아와서는 ‘나 왜 갔지’를 세 번쯤 생각한다. 그래도 내일 또 나간다.',
      keywords: ['참석률99%', '단톡방27', '3차생존'],
      baseProb: 86.1,
      best: 'TANGJIN',
      avoid: 'MIRUGI',
      rx: '캘린더에 ‘아무도 안 만나는 날’을 먼저 박아라. 그 빈칸이 너를 지켜준다. 3차는 진짜로 가지 마라.',
      forecast: '2026년 3월, 모임에서 만난 한 사람이 일이 됩니다.',
      items: [
        { n: '참석한 모임', q: '87회', a: 623000 },
        { n: '3차까지 생존', q: '12회', a: 148000 },
        { n: '생일 축하 메시지', q: '82건', a: 0 }
      ]
    },
    FOCUS: {
      id: 'FOCUS',
      emoji: '🎯',
      name: '선택적 집중력 승부사',
      short: '승부사',
      color: '#B39DFF',
      tagline: '“관심 없는 일엔 흐릿, 꽂히는 일엔 초인” — 벼락치기로 A+를 만드는 사람',
      desc: '하기 싫은 일엔 손가락 하나 움직이지 않지만, 꽂히면 밥도 안 먹고 12시간을 간다. 벼락치기로 결과를 만들고, 손해 보는 일은 정중하게 손절한다. 인생의 승부처에서만 힘을 쓰는 타입.',
      keywords: ['몰입', '벼락치기', '손절미학'],
      baseProb: 93.4,
      best: 'NJOB',
      avoid: 'MIRUGI',
      rx: '몰입은 무기, 타이머는 25분. 아침 한 칸에 가장 중요한 일 하나만 넣어라. 나머지 시간은 흘려보내도 된다.',
      forecast: '2026년 1월, 몰입 한 번으로 판이 바뀝니다. 타이밍은 이미 알고 있습니다.',
      items: [
        { n: '벼락치기 몰입', q: '14회', a: 0 },
        { n: '집중용 카페 결제', q: '46회', a: 287000 },
        { n: '정중한 손절', q: '9건', a: 0 }
      ]
    },
    JJANTECH: {
      id: 'JJANTECH',
      emoji: '🧾',
      name: '알뜰살뜰 짠테크 요정',
      short: '짠테크 요정',
      color: '#4FD1C5',
      tagline: '“이거 얼마야?”가 인사말인 사람 — 적립금 320원도 기억한다',
      desc: '적립금 320원, 포인트 1,240P, 캐시백 4,500원. 이 숫자들을 합치는 순간이 오늘의 하이라이트다. 남들이 커피 한 잔 살 때 나는 최저가 세 곳을 비교한다. 부자 될 사람 특유의 냄새가 난다.',
      keywords: ['적립금', '최저가', '환급요정'],
      baseProb: 89.0,
      best: 'FOCUS',
      avoid: 'TANGJIN',
      rx: '적립 100원 아끼려고 1시간 쓰지 마라. 시간도 자산이다. 대신 고정지출 세 개만 점검하면 1년에 30만원이 남는다.',
      forecast: '2026년 2월, 연말정산 환급금이 예상보다 큽니다. 그리고 바로 저축합니다.',
      items: [
        { n: '적립금 수집', q: '1,240P', a: 1240 },
        { n: '최저가 비교 검색', q: '512회', a: 0 },
        { n: '안 쓴 구독 정리', q: '4건', a: 43200 }
      ]
    },
    MIRUGI: {
      id: 'MIRUGI',
      emoji: '⏰',
      name: '미루기의 대가, 내일의 나에게 토스러',
      short: '토스러',
      color: '#C0BFB7',
      tagline: '“오늘 할 일을 내일의 나에게 정확하게 토스했다” — 새벽 4시의 집중력은 전설',
      desc: '오늘 할 일을 내일의 나에게 정확하게 토스했다. 내일의 나는 오늘의 나를 원망하지만, 그건 내일의 나가 할 일이다. 마감 전날 새벽 4시의 집중력은 전설이고, 그 전까지 유튜브가 내 친구다.',
      keywords: ['내일부터', '스누즈', '마감새벽'],
      baseProb: 78.9,
      best: 'HILLING',
      avoid: 'GATSAENG',
      rx: '내일의 너는 오늘의 너보다 바쁘다. 5분만, 지금 시작해라. 시작 버튼만 누르면 나머지는 생각보다 짧다.',
      forecast: '2026년 8월, 미뤄둔 일이 결국 해결됩니다. 대신 사흘 밤을 새웁니다.',
      items: [
        { n: '‘내일부터’ 선언', q: '156회', a: 0 },
        { n: '마감 전날 새벽 작업', q: '22회', a: 0 },
        { n: '야식 배달', q: '31회', a: 96500 }
      ]
    }
  };

  /* ============================================================
     2. 질문 8문항 (각 선택지: 주 유형 + 보조 유형)
     ============================================================ */
  var QUESTIONS = [
    {
      kicker: '연말 소비 습관',
      q: '연말 카드값 명세서를 열었을 때, 내 반응은?',
      opts: [
        { t: '“이건 다 나를 위한 투자지.” 하고 넘긴다', p: 'TANGJIN', s: 'HILLING' },
        { t: '“다음 달엔 진짜 절약한다.” (3년째 같은 말)', p: 'MIRUGI', s: 'JJANTECH' },
        { t: '숫자만 보고 조용히 닫았다. 안 본 걸로.', p: 'HILLING', s: 'MIRUGI' },
        { t: '카드 실적 채웠으니 오히려 이득이다', p: 'JJANTECH', s: 'FOCUS' }
      ]
    },
    {
      kicker: '새벽 감성',
      q: '새벽 2시, 나는 무엇을 하고 있을까?',
      opts: [
        { t: '‘갓생 루틴’ 영상 다섯 개째 정주행', p: 'GATSAENG', s: 'FOCUS' },
        { t: '배달앱 켜고 ‘치킨각’ 검색 중', p: 'TANGJIN', s: 'MIRUGI' },
        { t: '재택 부업 공고를 스크랩하고 있다', p: 'NJOB', s: 'GATSAENG' },
        { t: '자고 있다. 새벽은 내 시간이 아니다', p: 'HILLING', s: 'MIRUGI' }
      ]
    },
    {
      kicker: '인간관계',
      q: '친구가 “오늘 8시에 한잔?”이라고 보냈다.',
      opts: [
        { t: '이미 옷 갈아입는 중. 어디야?', p: 'INMAEK', s: 'TANGJIN' },
        { t: '“우리 집에서 하자”고 답한다', p: 'HILLING', s: 'MIRUGI' },
        { t: '“내일 아침 운동인데…” 하면서 결국 간다', p: 'GATSAENG', s: 'FOCUS' },
        { t: '세 시간 뒤에 읽음. 그리고 답 안 함', p: 'MIRUGI', s: 'HILLING' }
      ]
    },
    {
      kicker: '검색 기록',
      q: '2025년 내 검색어 기록을 공개한다면?',
      opts: [
        { t: '“N잡 부업 현실”', p: 'NJOB', s: 'FOCUS' },
        { t: '“연말정산 환급 많이 받는 법”', p: 'JJANTECH', s: 'FOCUS' },
        { t: '“무료 배달 쿠폰”', p: 'TANGJIN', s: 'INMAEK' },
        { t: '“집중력 높이는 법”', p: 'FOCUS', s: 'GATSAENG' }
      ]
    },
    {
      kicker: '일·공부 스타일',
      q: '마감이 사흘 남았다. 나의 작업 방식은?',
      opts: [
        { t: '오늘 끝낼 수 있는 건 오늘 끝낸다', p: 'FOCUS', s: 'GATSAENG' },
        { t: '계획표부터 예쁘게 짠다. 실행은 그다음', p: 'GATSAENG', s: 'FOCUS' },
        { t: '마감 전날 새벽 4시의 나를 믿는다', p: 'MIRUGI', s: 'GATSAENG' },
        { t: '“마감이 언제였지?” 단톡방부터 확인한다', p: 'INMAEK', s: 'MIRUGI' }
      ]
    },
    {
      kicker: '갤러리 취향',
      q: '내 폰 갤러리 최근 사진 세 장은?',
      opts: [
        { t: '인생네컷과 모임 단체샷', p: 'INMAEK', s: 'TANGJIN' },
        { t: '적립·환급 스크린샷', p: 'JJANTECH', s: 'GATSAENG' },
        { t: '저장한 명언·글귀 캡처', p: 'GATSAENG', s: 'HILLING' },
        { t: '배달 음식 인증샷', p: 'TANGJIN', s: 'HILLING' }
      ]
    },
    {
      kicker: '2026 목표',
      q: '2026년 목표를 딱 하나만 세운다면?',
      opts: [
        { t: '“월 30만원 부수입 만들기”', p: 'NJOB', s: 'GATSAENG' },
        { t: '“새벽 1시 전에 자기”', p: 'GATSAENG', s: 'NJOB' },
        { t: '“안 쓰는 구독 다 정리하기”', p: 'JJANTECH', s: 'FOCUS' },
        { t: '“아무 계획 없이 사는 것”', p: 'HILLING', s: 'MIRUGI' }
      ]
    },
    {
      kicker: '올해의 말',
      q: '올해 내가 가장 많이 한 말은?',
      opts: [
        { t: '“이거 얼마야?”', p: 'JJANTECH', s: 'HILLING' },
        { t: '“이번엔 진짜 간다”', p: 'INMAEK', s: 'TANGJIN' },
        { t: '“내일부터”', p: 'MIRUGI', s: 'HILLING' },
        { t: '“지금 좀 바빠”', p: 'FOCUS', s: 'NJOB' }
      ]
    }
  ];

  /* ============================================================
     3. 유틸
     ============================================================ */
  var state = { name: '', answers: [], index: 0, typeId: null, shared: false };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hash32(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function num(n) { return n.toLocaleString('ko-KR'); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function nowStamp() {
    var d = new Date();
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()) +
      ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function probOf(t, name) {
    var h = hash32(t.id + '|' + (name || ''));
    var jitter = ((h % 19) - 9) / 10;         // -0.9 ~ +0.9
    return Math.max(52, Math.min(99.4, Math.round((t.baseProb + jitter) * 10) / 10));
  }
  function totalOf(t) {
    return t.items.reduce(function (a, b) { return a + b.a; }, 0);
  }
  function serialOf(t, name) {
    var h = hash32(t.id + '#' + (name || ''));
    var d = new Date();
    var mid = 1000 + (h % 9000);
    var tail = 10 + ((h >>> 7) % 90);
    return pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + mid + '-' + tail;
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }

  /* ============================================================
     4. 화면 전환
     ============================================================ */
  function showScreen(name) {
    ['start', 'quiz', 'loading', 'result'].forEach(function (k) {
      var el = $('screen-' + k);
      if (el) el.classList.toggle('is-active', k === name);
    });
    document.body.setAttribute('data-screen', name);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ============================================================
     5. 카운터 / 바코드
     ============================================================ */
  var storedCount = 0;
  try { storedCount = parseInt(localStorage.getItem('ddk_issued') || '0', 10) || 0; } catch (e) { storedCount = 0; }

  function issuedCount() {
    var base = CFG.COUNT_BASE || 128470;
    var launch = Date.parse(CFG.COUNT_LAUNCH || '2026-12-15T00:00:00+09:00');
    if (isNaN(launch)) launch = Date.now();
    var hours = Math.max(0, (Date.now() - launch) / 36e5);
    return Math.floor(base + hours * (CFG.COUNT_GROWTH_PER_HOUR || 118) + storedCount);
  }

  function bumpIssued() {
    try { localStorage.setItem('ddk_issued', String(storedCount + 1)); } catch (e) { /* ignore */ }
    storedCount += 1;
  }

  function animateCount(el, target) {
    var start = Math.max(0, target - 900);
    var t0 = null, dur = 1400;
    function frame(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = num(Math.round(start + (target - start) * eased));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function barcodeHTML(seed, count) {
    var out = '', h = hash32(String(seed));
    for (var i = 0; i < (count || 56); i++) {
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      var w = 1 + (h % 3);
      var m = 1 + ((h >>> 5) % 2);
      out += '<i style="width:' + w + 'px;margin-right:' + m + 'px"></i>';
    }
    return out;
  }

  /* ============================================================
     6. 퀴즈
     ============================================================ */
  function startQuiz() {
    var input = $('nickname');
    var v = (input.value || '').trim().slice(0, 12);
    state.name = v || '익명의 갓생러';
    state.answers = [];
    state.index = 0;
    state.shared = false;
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ }
    showScreen('quiz');
    renderQuestion(0);
  }

  function renderQuestion(i) {
    var q = QUESTIONS[i];
    var body = $('quizBody');
    $('qNow').textContent = String(i + 1);
    $('qTotal').textContent = String(QUESTIONS.length);
    var pct = ((i + 1) / QUESTIONS.length) * 100;
    $('progressBar').style.width = pct + '%';
    $('progress').setAttribute('aria-valuenow', String(i + 1));
    $('backBtn').disabled = i === 0;

    $('qKicker').textContent = 'Q' + (i + 1) + ' · ' + (q.kicker || '연말 결산');
    $('qText').textContent = q.q;

    var box = $('qOptions');
    box.innerHTML = '';
    q.opts.forEach(function (o, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.setAttribute('data-k', String(k));
      b.innerHTML = '<span class="opt__k">' + 'ABCD'[k] + '</span><span class="opt__t">' + esc(o.t) + '</span>';
      b.addEventListener('click', function () { pick(k); });
      box.appendChild(b);
    });

    body.classList.remove('is-enter');
    void body.offsetWidth;
    body.classList.add('is-enter');
  }

  var picking = false;
  function pick(k) {
    if (picking) return;
    picking = true;
    var opts = $('qOptions').querySelectorAll('.opt');
    if (opts[k]) opts[k].classList.add('is-picked');
    state.answers[state.index] = k;
    setTimeout(function () {
      picking = false;
      if (state.index < QUESTIONS.length - 1) {
        state.index += 1;
        renderQuestion(state.index);
      } else {
        goLoading();
      }
    }, 260);
  }

  function goBack() {
    if (state.index === 0) { showScreen('start'); return; }
    state.index -= 1;
    renderQuestion(state.index);
  }

  /* ============================================================
     7. 결과 계산
     ============================================================ */
  function computeType(answers) {
    var pts = {}, prim = {};
    Object.keys(TYPES).forEach(function (k) { pts[k] = 0; prim[k] = 0; });
    answers.forEach(function (k, qi) {
      var o = QUESTIONS[qi] && QUESTIONS[qi].opts[k];
      if (!o) return;
      pts[o.p] = (pts[o.p] || 0) + 2;
      prim[o.p] = (prim[o.p] || 0) + 1;
      if (o.s) pts[o.s] = (pts[o.s] || 0) + 1;
    });
    var order = Object.keys(TYPES);
    var best = order[0];
    order.forEach(function (k) {
      if (pts[k] > pts[best] || (pts[k] === pts[best] && prim[k] > prim[best])) best = k;
    });
    return best;
  }

  /* ============================================================
     8. 로딩 → 결과
     ============================================================ */
  function goLoading() {
    showScreen('loading');
    var txt = $('loadingText');
    var msgs = ['2025년 업보 정산 중…', '2026년 떡상 코드 인쇄 중…'];
    txt.textContent = msgs[0];
    var t1 = setTimeout(function () { txt.textContent = msgs[1]; }, 640);
    var t2 = setTimeout(function () {
      clearTimeout(t1);
      state.typeId = computeType(state.answers);
      bumpIssued();
      showResult(TYPES[state.typeId], state.name, false);
    }, 1320);
    state._timers = [t1, t2];
  }

  /* ============================================================
     9. 결과 렌더
     ============================================================ */
  function receiptHTML(t, name) {
    var prob = probOf(t, name);
    var on = Math.round(prob / 100 * 30);
    var bar = '';
    for (var i = 0; i < 30; i++) bar += '<i class="' + (i < on ? 'on' : '') + '"></i>';
    var items = t.items.map(function (it) {
      return '<div class="r-item"><span class="r-item__n">' + esc(it.n) + '</span>' +
        '<span class="r-item__q">' + esc(it.q) + '</span>' +
        '<span class="r-item__a">' + (it.a === 0 ? '무료' : num(it.a)) + '</span></div>';
    }).join('');
    var kws = t.keywords.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('');
    var no = serialOf(t, name);

    return '' +
      '<div class="r-head">' +
        '<div class="r-brand">DDAKSANG STORE</div>' +
        '<div class="r-stamp">떡상<br>확정</div>' +
      '</div>' +
      '<h2 class="r-title">2026 나의 떡상 영수증</h2>' +
      '<p class="r-sub">2025 연말 결산 · 2026 인생 청구서</p>' +
      '<div class="r-meta"><span>고객명 ' + esc(name) + '</span><span>NO. ' + no + '</span></div>' +
      '<div class="r-type">' +
        '<div class="r-type__emoji">' + t.emoji + '</div>' +
        '<h3 class="r-type__name">' + esc(t.name) + '</h3>' +
        '<p class="r-type__tag">' + esc(t.tagline) + '</p>' +
        '<div class="r-kw">' + kws + '</div>' +
      '</div>' +
      '<div class="r-prob"><span class="r-prob__k">2026 떡상 확률</span>' +
        '<span class="r-prob__v">' + prob.toFixed(1) + '<i>%</i></span></div>' +
      '<div class="r-bar">' + bar + '</div>' +
      '<p class="r-desc">' + esc(t.desc) + '</p>' +
      '<div class="r-items">' +
        '<div class="r-items__head"><span>품목</span><span>수량</span><span>금액</span></div>' +
        items +
        '<div class="r-total"><span>합계 · 2025년 결산</span><b>' + num(totalOf(t)) + '원</b></div>' +
      '</div>' +
      '<dl class="r-compat">' +
        '<div><dt>찰떡 궁합</dt><dd>' + esc(TYPES[t.best].name) + '</dd></div>' +
        '<div><dt>피해야 할 유형</dt><dd>' + esc(TYPES[t.avoid].name) + '</dd></div>' +
      '</dl>' +
      '<div class="r-rx"><div class="r-rx__k">2026 처방전</div><p class="r-rx__t">' + esc(t.rx) + '</p></div>' +
      '<div class="r-forecast"><div class="r-rx__k">2026 한 줄 예언</div><p>' + esc(t.forecast) + '</p></div>' +
      '<div class="r-barcode">' + barcodeHTML(t.id + name, 60) + '</div>' +
      '<div class="r-code">' + no.replace(/-/g, ' ') + '</div>' +
      '<div class="r-foot">발급일시 ' + nowStamp() + ' · 재미로 발급된 영수증입니다<br>' +
        '실제 청구되지 않으며, 어떤 개인정보도 저장되지 않습니다</div>';
  }

  function showResult(t, name, shared) {
    state.typeId = t.id;
    state.name = name;
    state.shared = !!shared;
    document.documentElement.style.setProperty('--accent', t.color);

    $('receipt').innerHTML = receiptHTML(t, name);
    $('sharedCta').hidden = !shared;
    $('screen-result').style.setProperty('--accent', t.color);
    showScreen('result');

    var stage = $('receiptStage');
    stage.classList.remove('is-out');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { stage.classList.add('is-out'); });
    });

    // 추천템
    var boost = (CFG.AFFILIATE_ITEMS && (CFG.AFFILIATE_ITEMS[t.id] || CFG.AFFILIATE_ITEMS.DEFAULT)) || null;
    var section = $('booster');
    if (CFG.AFFILIATE_ENABLED === false || !boost) {
      section.style.display = 'none';
    } else {
      section.style.display = '';
      $('boosterTitle').textContent = boost.title || '';
      $('boosterDesc').textContent = boost.desc || '';
      var url = boost.url;
      if (!url && boost.searchQuery) {
        url = 'https://www.coupang.com/np/search?q=' + encodeURIComponent(boost.searchQuery);
      }
      var link = $('boosterLink');
      if (url) { link.href = url; link.style.display = ''; }
      else { link.style.display = 'none'; }
      $('boosterDisc').style.display = (CFG.SHOW_AFFILIATE_DISCLOSURE === false) ? 'none' : '';
    }

    // 후원 문구
    var supportTxt = document.querySelector('.support__txt');
    if (supportTxt) {
      supportTxt.innerHTML = (CFG.SUPPORT_TITLE || '2026 대박 부적 복채 내기') +
        '<em>' + (CFG.SUPPORT_DESC || '떡상 기운 한 스푼 후원하기') + '</em>';
    }

    // URL 반영
    if (!shared) {
      try {
        var u = new URL(location.href);
        u.searchParams.set('type', t.id);
        if (name && name !== '익명의 갓생러') u.searchParams.set('name', name);
        history.replaceState(null, '', u.toString());
      } catch (e) { /* ignore */ }
    }

    initAds();
  }

  /* ============================================================
     10. 공유 / 저장 / 후원
     ============================================================ */
  function shareURL(t, name) {
    var base = (CFG.SITE_URL || (location.origin + location.pathname)).replace(/\?.*$/, '');
    var u = base + '?type=' + encodeURIComponent(t.id);
    if (name && name !== '익명의 갓생러') u += '&name=' + encodeURIComponent(name);
    return u;
  }

  function copyLink() {
    var t = TYPES[state.typeId];
    if (!t) return;
    var url = shareURL(t, state.name);
    function done() { toast('링크 복사 완료! 친구한테 보내봐 🧾'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
    } else { fallbackCopy(url); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ---------- PNG ---------- */
  var C_SANS = '"Apple SD Gothic Neo","Pretendard","Noto Sans KR","Malgun Gothic","Segoe UI",sans-serif';
  var C_MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,"Noto Sans Mono",monospace';
  var C_EMOJI = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';

  function setFont(ctx, weight, size, family) { ctx.font = weight + ' ' + size + 'px ' + family; }

  function wrapLines(ctx, text, maxW) {
    var lines = [], cur = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === '\n') { lines.push(cur); cur = ''; continue; }
      var test = cur + ch;
      if (ctx.measureText(test).width > maxW && cur) {
        if (/[,.!?·’”)\]]/.test(ch)) { cur = test; lines.push(cur); cur = ''; continue; }
        lines.push(cur);
        cur = ch === ' ' ? '' : ch;
      } else { cur = test; }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function dashedLine(ctx, x1, x2, y, dash, gap) {
    ctx.save();
    ctx.strokeStyle = 'rgba(18,18,14,.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([dash || 8, gap || 6]);
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* 영수증 본문 레이아웃: dry=true 면 높이만 계산 */
  function drawBody(ctx, t, name, baseY, px, pw, s, dry) {
    var F = function (n) { return Math.round(n * s); };
    var pad = F(56);
    var L = px + pad, R = px + pw - pad, CW = pw - pad * 2, CX = px + pw / 2;
    var y = baseY + pad + F(18);

    function txt(str, font, color, align, x) {
      if (!dry) { ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align || 'left'; ctx.fillText(str, x === undefined ? L : x, y); }
    }

    /* --- header --- */
    if (!dry) ctx.letterSpacing = F(7) + 'px';
    txt('DDAKSANG STORE', '700 ' + F(23) + 'px ' + C_MONO, '#7A7566', 'left');
    if (!dry) ctx.letterSpacing = '0px';
    if (!dry) {
      ctx.save();
      ctx.translate(R - F(75), y - F(38));
      ctx.rotate(-6 * Math.PI / 180);
      ctx.strokeStyle = 'rgba(226,58,34,.65)';
      ctx.lineWidth = F(3);
      roundRect(ctx, -F(75), 0, F(150), F(58), F(6));
      ctx.stroke();
      ctx.fillStyle = 'rgba(226,58,34,.85)';
      ctx.font = '700 ' + F(26) + 'px ' + C_MONO;
      ctx.textAlign = 'center';
      ctx.fillText('떡상 확정', 0, F(38));
      ctx.restore();
    }
    y += F(56);

    /* --- title --- */
    ctx.letterSpacing = '0px';
    txt('2026 나의 떡상 영수증', '900 ' + F(50) + 'px ' + C_SANS, '#12120E', 'left');
    y += F(52);
    txt('2025 연말 결산 · 2026 인생 청구서', '500 ' + F(23) + 'px ' + C_SANS, '#8B8677', 'left');
    y += F(34);

    if (!dry) dashedLine(ctx, L, R, y);
    y += F(30);

    /* --- meta --- */
    txt('고객명 ' + name, '500 ' + F(21) + 'px ' + C_MONO, '#6E6A5C', 'left');
    txt('NO. ' + serialOf(t, name), '500 ' + F(21) + 'px ' + C_MONO, '#6E6A5C', 'right', R);
    y += F(46);

    /* --- type --- */
    if (!dry) {
      ctx.textAlign = 'center';
      ctx.font = '600 ' + F(54) + 'px ' + C_EMOJI;
      ctx.fillText(t.emoji, CX, y);
    }
    y += F(56);

    ctx.font = '900 ' + F(52) + 'px ' + C_SANS;
    var nameLines = wrapLines(ctx, t.name, CW);
    nameLines.forEach(function (ln) {
      txt(ln, '900 ' + F(52) + 'px ' + C_SANS, '#12120E', 'center', CX);
      y += F(58);
    });

    ctx.font = '500 ' + F(24) + 'px ' + C_SANS;
    var tagLines = wrapLines(ctx, t.tagline, CW);
    tagLines.forEach(function (ln) {
      txt(ln, '500 ' + F(24) + 'px ' + C_SANS, '#5E5A4D', 'center', CX);
      y += F(34);
    });

    /* keywords */
    y += F(10);
    ctx.font = '500 ' + F(21) + 'px ' + C_MONO;
    var chipH = F(38), chipGap = F(8), gapIn = F(24);
    var widths = t.keywords.map(function (k) { return ctx.measureText(k).width + gapIn; });
    var totalW = widths.reduce(function (a, b) { return a + b; }, 0) + chipGap * (t.keywords.length - 1);
    var cx0 = CX - totalW / 2;
    t.keywords.forEach(function (k, i) {
      if (!dry) {
        ctx.fillStyle = 'rgba(18,18,14,.07)';
        roundRect(ctx, cx0, y - chipH + F(12), widths[i], chipH, chipH / 2);
        ctx.fill();
        ctx.fillStyle = '#3D3A32';
        ctx.font = '500 ' + F(21) + 'px ' + C_MONO;
        ctx.textAlign = 'center';
        ctx.fillText(k, cx0 + widths[i] / 2, y + F(2));
      }
      cx0 += widths[i] + chipGap;
    });
    y += F(44);

    /* --- probability --- */
    y += F(24);
    txt('2026 떡상 확률', '700 ' + F(21) + 'px ' + C_MONO, '#8B8677', 'left');
    var prob = probOf(t, name);
    if (!dry) ctx.letterSpacing = '0px';
    txt(prob.toFixed(1), '700 ' + F(56) + 'px ' + C_MONO, '#12120E', 'right', R - F(26));
    txt('%', '700 ' + F(24) + 'px ' + C_MONO, '#6E6A5C', 'right', R);
    y += F(18);

    /* bar */
    var blocks = 30, bw = (CW - (blocks - 1) * F(5)) / blocks, on = Math.round(prob / 100 * blocks);
    if (!dry) {
      for (var i = 0; i < blocks; i++) {
        ctx.fillStyle = i < on ? '#12120E' : 'rgba(18,18,14,.09)';
        ctx.fillRect(L + i * (bw + F(5)), y, bw, F(16));
      }
    }
    y += F(40);

    if (!dry) dashedLine(ctx, L, R, y);
    y += F(34);

    /* --- desc --- */
    ctx.font = '400 ' + F(24) + 'px ' + C_SANS;
    var descLines = wrapLines(ctx, t.desc, CW);
    descLines.forEach(function (ln) {
      txt(ln, '400 ' + F(24) + 'px ' + C_SANS, '#3A372F', 'left');
      y += F(37);
    });
    y += F(14);

    /* --- items --- */
    if (!dry) { ctx.strokeStyle = 'rgba(18,18,14,.18)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke(); }
    y += F(28);
    if (!dry) ctx.letterSpacing = F(3) + 'px';
    txt('품목', '700 ' + F(19) + 'px ' + C_MONO, '#9A9585', 'left');
    txt('수량', '700 ' + F(19) + 'px ' + C_MONO, '#9A9585', 'right', R - F(150));
    txt('금액', '700 ' + F(19) + 'px ' + C_MONO, '#9A9585', 'right', R);
    if (!dry) ctx.letterSpacing = '0px';
    y += F(22);

    t.items.forEach(function (it) {
      y += F(14);
      txt(it.n, '400 ' + F(23) + 'px ' + C_SANS, '#2C2A24', 'left');
      txt(it.q, '400 ' + F(21) + 'px ' + C_MONO, '#7C7768', 'right', R - F(150));
      txt(it.a === 0 ? '무료' : num(it.a), '400 ' + F(23) + 'px ' + C_MONO, '#2C2A24', 'right', R);
      y += F(10);
      if (!dry) dashedLine(ctx, L, R, y, 3, 4);
      y += F(12);
    });

    y += F(16);
    txt('합계 · 2025년 결산', '700 ' + F(23) + 'px ' + C_SANS, '#2C2A24', 'left');
    txt(num(totalOf(t)) + '원', '700 ' + F(30) + 'px ' + C_MONO, '#12120E', 'right', R);
    y += F(36);

    /* --- compat --- */
    if (!dry) dashedLine(ctx, L, R, y);
    y += F(34);
    var compat = [
      ['찰떡 궁합', TYPES[t.best].name],
      ['피해야 할 유형', TYPES[t.avoid].name]
    ];
    compat.forEach(function (row) {
      if (!dry) ctx.letterSpacing = F(3) + 'px';
      txt(row[0], '700 ' + F(19) + 'px ' + C_MONO, '#9A9585', 'left');
      if (!dry) ctx.letterSpacing = '0px';
      txt(row[1], '700 ' + F(23) + 'px ' + C_SANS, '#2C2A24', 'right', R);
      y += F(38);
    });
    y += F(12);

    /* --- prescription box --- */
    ctx.font = '400 ' + F(23) + 'px ' + C_SANS;
    var rxLines = wrapLines(ctx, t.rx, CW - F(44));
    var rxH = F(30) + rxLines.length * F(35) + F(24);
    if (!dry) {
      ctx.save();
      ctx.strokeStyle = 'rgba(18,18,14,.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([9, 6]);
      roundRect(ctx, L, y, CW, rxH, F(8));
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = 'rgba(18,18,14,.035)';
      roundRect(ctx, L, y, CW, rxH, F(8));
      ctx.fill();
      ctx.letterSpacing = F(3) + 'px';
      ctx.font = '700 ' + F(18) + 'px ' + C_MONO;
      ctx.fillStyle = '#8B8677';
      ctx.textAlign = 'left';
      ctx.fillText('2026 처방전', L + F(22), y + F(36));
      ctx.letterSpacing = '0px';
      var ly = y + F(36);
      rxLines.forEach(function (ln) {
        ly += F(35);
        ctx.font = '400 ' + F(23) + 'px ' + C_SANS;
        ctx.fillStyle = '#2C2A24';
        ctx.textAlign = 'left';
        ctx.fillText(ln, L + F(22), ly);
      });
    }
    y += rxH + F(18);

    /* --- forecast box --- */
    ctx.font = '400 ' + F(23) + 'px ' + C_SANS;
    var fcLines = wrapLines(ctx, t.forecast, CW - F(44));
    var fcH = F(30) + fcLines.length * F(35) + F(22);
    if (!dry) {
      ctx.fillStyle = 'rgba(18,18,14,.055)';
      roundRect(ctx, L, y, CW, fcH, F(8));
      ctx.fill();
      ctx.letterSpacing = F(3) + 'px';
      ctx.font = '700 ' + F(18) + 'px ' + C_MONO;
      ctx.fillStyle = '#7A7566';
      ctx.textAlign = 'left';
      ctx.fillText('2026 한 줄 예언', L + F(22), y + F(34));
      ctx.letterSpacing = '0px';
      var fy = y + F(34);
      fcLines.forEach(function (ln) {
        fy += F(35);
        ctx.font = '400 ' + F(23) + 'px ' + C_SANS;
        ctx.fillStyle = '#3A372F';
        ctx.textAlign = 'left';
        ctx.fillText(ln, L + F(22), fy);
      });
    }
    y += fcH + F(26);

    /* --- barcode --- */
    if (!dry) {
      var bx = L, bh = F(104), seed = hash32(t.id + name), h2 = seed;
      for (var b = 0; b < 260 && bx < R - F(5); b++) {
        h2 = (Math.imul(h2, 1103515245) + 12345) >>> 0;
        var w = F(2) + (h2 % 4);
        var gap = F(2) + ((h2 >>> 5) % F(3));
        ctx.fillStyle = '#12120E';
        ctx.fillRect(bx, y, w, bh);
        bx += w + gap;
      }
      ctx.font = '400 ' + F(19) + 'px ' + C_MONO;
      ctx.fillStyle = '#5E5A4D';
      ctx.textAlign = 'center';
      ctx.letterSpacing = F(6) + 'px';
      ctx.fillText(serialOf(t, name).replace(/-/g, '  '), CX, y + bh + F(30));
      ctx.letterSpacing = '0px';
    }
    y += F(104) + F(52);

    /* --- footer --- */
    if (!dry) { ctx.strokeStyle = 'rgba(18,18,14,.14)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(R, y); ctx.stroke(); }
    y += F(28);
    txt('발급일시 ' + nowStamp() + ' · 재미로 발급된 영수증입니다', '400 ' + F(19) + 'px ' + C_SANS, '#9A9585', 'center', CX);
    y += F(28);
    txt('실제 청구되지 않으며, 어떤 개인정보도 저장되지 않습니다', '400 ' + F(19) + 'px ' + C_SANS, '#9A9585', 'center', CX);
    y += F(14);

    return (y + pad) - baseY;
  }

  function drawPaper(ctx, t, name, top, paperH) {
    var px = 110, pw = 860, tooth = 16, th = 12;
    ctx.beginPath();
    var i;
    ctx.moveTo(px, top + th);
    for (i = 0; i < pw / tooth; i++) {          // 윗면 톱니
      var x0 = px + i * tooth;
      ctx.lineTo(x0 + tooth / 2, top);
      ctx.lineTo(x0 + tooth, top + th);
    }
    ctx.lineTo(px + pw, top + paperH - th);
    for (i = Math.floor(pw / tooth); i > 0; i--) { // 아랫면 톱니
      var x1 = px + i * tooth;
      ctx.lineTo(x1 - tooth / 2, top + paperH);
      ctx.lineTo(x1 - tooth, top + paperH - th);
    }
    ctx.closePath();
    ctx.fillStyle = '#F8F4EA';
    ctx.fill();
  }

  function drawShareCard(ctx) {
    var t = TYPES[state.typeId], name = state.name;
    var W = 1080, H = 1920;

    ctx.fillStyle = '#0C0C0A';
    ctx.fillRect(0, 0, W, H);
    var g = ctx.createRadialGradient(160, -80, 0, 160, -80, 900);
    g.addColorStop(0, 'rgba(216,255,62,.14)'); g.addColorStop(1, 'rgba(216,255,62,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(980, 1800, 0, 980, 1800, 820);
    g.addColorStop(0, 'rgba(226,58,34,.12)'); g.addColorStop(1, 'rgba(226,58,34,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    /* two-pass layout */
    var px = 110, pw = 860;
    var s = 1;
    var h = drawBody(ctx, t, name, 0, px, pw, s, true);
    var avail = 1660;
    if (h > avail) { s = Math.max(0.8, avail / h); h = drawBody(ctx, t, name, 0, px, pw, s, true); }
    var top = Math.max(70, Math.round((H - h - 120) / 2));
    if (top + h > H - 120) top = Math.max(50, H - 120 - h);

    /* shadow */
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.55)';
    ctx.shadowBlur = 60;
    ctx.shadowOffsetY = 30;
    drawPaper(ctx, t, name, top, h);
    ctx.restore();
    drawPaper(ctx, t, name, top, h);
    drawBody(ctx, t, name, top, px, pw, s, false);

    /* bottom CTA */
    var y = Math.min(H - 88, top + h + 78);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#D8FF3E';
    ctx.font = '700 27px ' + C_SANS;
    ctx.letterSpacing = '1px';
    ctx.fillText('나도 내 떡상 영수증 뽑으러 가기 →', W / 2, y);
    ctx.fillStyle = 'rgba(248,244,234,.45)';
    ctx.font = '500 21px ' + C_MONO;
    ctx.letterSpacing = '2px';
    ctx.fillText((CFG.SITE_URL || 'https://channe9079-lab.github.io/2026-receipt/').replace(/^https?:\/\//, '').replace(/\/$/, ''), W / 2, y + 34);
    ctx.letterSpacing = '0px';
  }

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  var saving = false;
  function savePNG() {
    if (saving) return;
    saving = true;
    var t = TYPES[state.typeId];
    if (!t) { saving = false; return; }

    var run = function () {
      try {
        var canvas = document.createElement('canvas');
        canvas.width = 1080; canvas.height = 1920;
        var ctx = canvas.getContext('2d');
        drawShareCard(ctx);
        var fname = '2026_떡상영수증_' + t.short.replace(/\s/g, '') + '.png';

        canvas.toBlob(function (blob) {
          if (!blob) { toast('이미지를 만들지 못했어요. 다시 시도해줘!'); saving = false; return; }
          var url = URL.createObjectURL(blob);
          if (isIOS()) {
            openModal('영수증이 완성됐어요 🧾', '<img class="modal__img" src="' + url + '" alt="2026 떡상 영수증"><p>이미지를 <b>길게 눌러 ‘사진에 추가’</b>하면 저장됩니다. 스토리에 바로 올려보세요.</p>');
            setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
          } else {
            var a = document.createElement('a');
            a.href = url;
            a.download = fname;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(function () { URL.revokeObjectURL(url); }, 8000);
            toast('영수증 저장 완료! 스토리에 올려봐 🧾');
          }
          saving = false;
        }, 'image/png');
      } catch (err) {
        saving = false;
        toast('이미지 생성에 실패했어요. 다시 시도해줘!');
        console.error(err);
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run, run);
    } else { run(); }
  }

  /* ---------- modal ---------- */
  function openModal(title, bodyHTML) {
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = bodyHTML;
    $('modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    $('modal').hidden = true;
    document.body.style.overflow = '';
  }

  function onSupport() {
    if (CFG.SUPPORT_LINK) {
      window.open(CFG.SUPPORT_LINK, '_blank', 'noopener');
      return;
    }
    openModal('복채(후원) 창고를 준비 중이에요 🍀',
      '<p>지금은 후원 링크를 준비하고 있어요. 대신 <b>영수증을 친구에게 공유</b>하면 떡상 기운이 세 배로 돌아옵니다.</p>' +
      '<button class="btn btn--primary btn--wide btn--sm" type="button" id="modalShare">링크 복사해서 공유하기</button>');
    var b = $('modalShare');
    if (b) b.addEventListener('click', function () { copyLink(); closeModal(); });
  }

  /* ---------- ads ---------- */
  var adsInited = false;
  function initAds() {
    if (adsInited) return;
    if (!CFG.ADSENSE_CLIENT || !CFG.AD_SLOTS || !CFG.AD_SLOTS.result) return;
    adsInited = true;
    try {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CFG.ADSENSE_CLIENT;
      s.crossOrigin = 'anonymous';
      document.head.appendChild(s);
      var slot = $('adSlot');
      slot.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + CFG.ADSENSE_CLIENT +
        '" data-ad-slot="' + CFG.AD_SLOTS.result + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      slot.hidden = false;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) { /* 광고는 조용히 생략 */ }
  }

  /* ============================================================
     11. 초기화
     ============================================================ */
  function boot() {
    /* 카운터 */
    var total = issuedCount();
    animateCount($('brandCount'), total);
    var mc = $('mobileCount');
    if (mc) animateCount(mc, total);

    /* 시작 화면 바코드 */
    var sb = document.querySelector('.barcode--starter');
    if (sb) sb.innerHTML = barcodeHTML('2026-starter', 44);

    /* 이벤트 */
    $('startForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (document.activeElement) document.activeElement.blur();
      startQuiz();
    });
    $('backBtn').addEventListener('click', goBack);
    $('copyBtn').addEventListener('click', copyLink);
    $('retryBtn').addEventListener('click', function () {
      try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ }
      $('sharedCta').hidden = true;
      showScreen('start');
      $('nickname').value = (state.name && state.name !== '익명의 갓생러') ? state.name : '';
      setTimeout(function () { $('nickname').focus(); }, 120);
    });
    $('ctaStart').addEventListener('click', function () {
      $('sharedCta').hidden = true;
      showScreen('start');
      $('nickname').focus();
    });
    $('saveBtn').addEventListener('click', savePNG);
    $('supportBtn').addEventListener('click', onSupport);

    document.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
      if (document.body.getAttribute('data-screen') !== 'quiz') return;
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (/^[1-4]$/.test(e.key)) { pick(parseInt(e.key, 10) - 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'Backspace') { e.preventDefault(); goBack(); }
    });

    /* 공유 링크로 들어온 경우 */
    var params = new URLSearchParams(location.search);
    var tid = params.get('type');
    var nm = (params.get('name') || '').slice(0, 12).trim();
    if (tid && TYPES[tid]) {
      showResult(TYPES[tid], nm || '익명의 갓생러', true);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
