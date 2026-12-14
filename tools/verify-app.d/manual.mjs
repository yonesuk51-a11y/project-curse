// 현장 지침 추가 검사 — 등록증 그림(manual-card.js)과 등록 양식 바로 가기(#field-manual/register). 2026-09-25 사용자 결정. (담당: Claude)
// 그리기는 브라우저에서 확인한다. 여기서는 기기 밖으로 보내는 요청이 없는지, 번호·시각·파일 이름 규칙과 연결을 본다.
import vm from 'node:vm';
import assert from 'node:assert/strict';

export default function ({ add, read, context, app }) {
  const check = (name, run) => {
    try {
      run();
      add(name, true);
    } catch (error) {
      add(name, false, error.message);
    }
  };
  const card = read('assets/app/js/screens/manual-card.js');
  const manual = read('assets/app/js/screens/manual.js');

  check('register-card-loaded-before-manual', () => {
    const cardAt = app.indexOf('assets/app/js/screens/manual-card.js');
    const manualAt = app.indexOf('assets/app/js/screens/manual.js');
    assert.ok(cardAt > -1 && manualAt > cardAt, 'manual-card.js를 manual.js 앞에서 부른다');
  });

  check('register-card-stays-on-device', () => {
    // 방문자 사진은 기기 밖으로 나가지 않는다 — 네트워크로 보내는 API를 쓰지 않는다
    const network = /\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|navigator\.share/;
    assert.ok(!network.test(card), 'manual-card.js');
    assert.ok(!network.test(manual), 'manual.js');
    assert.ok(!/innerHTML/.test(card) && !/innerHTML/.test(manual), 'innerHTML 금지');
    assert.ok(manual.includes("accept: 'image/*'"), '그림 파일만 받는다');
    assert.ok(card.includes('공식 기록이 아닙니다') && manual.includes('공식 기록이 아닙니다'), '교류용이라는 줄');
  });

  check('register-card-number-time-filename', () => {
    const c = { console, Math, Date, Array, String, Object, Promise };
    c.window = c;
    c.document = { createElement: () => ({}), body: { append() {} } };
    vm.createContext(c);
    vm.runInContext(card, c);
    const R = c.PCRegisterCard;
    assert.equal(R.WIDTH, 1080);
    assert.equal(R.HEIGHT, 1350);
    const a = R.regNo({ name: '한서윤', callsign: '까마귀 2', faction: 'N.H.C' });
    assert.match(a, /^PC03-[0-9A-Z]{6}$/);
    assert.equal(R.regNo({ name: '한서윤', callsign: '까마귀 2', faction: 'N.H.C' }), a, '같은 값이면 같은 번호');
    assert.notEqual(R.regNo({ name: '한서윤', callsign: '까마귀 3', faction: 'N.H.C' }), a, '값이 다르면 다른 번호');
    assert.equal(R.dtg(new Date(Date.UTC(2026, 8, 25, 1, 56))), '250156ZSEP42', '단말 시각은 2042년');
    assert.equal(R.filename({ name: 'a/b:c <d>' }), 'project-curse-등록증-abc-d.png', '파일 이름에 못 쓰는 글자를 뺀다');
    assert.equal(R.filename({}), 'project-curse-등록증-무명.png');
  });

  check('register-shortcut-and-missing-section', () => {
    assert.ok(manual.includes("part !== 'register'") && manual.includes("'SECTION NOT FOUND'"), '없는 항목은 없다고 표시한다');
    assert.ok(manual.includes('PC.screen({ id: \'field-manual\', mount, show, hide })'), '떠날 때 타이머를 정리한다');
    assert.ok(read('assets/app/js/screens/home.js').includes("PC.href('field-manual', 'register')"), '상황판 바로 가기');
    const form = context.ProjectCurseCommunityGuide?.guide?.sections?.find?.((section) => section.id === 'form');
    assert.equal(form?.link?.route?.join('/'), 'field-manual/register', '자캐 설정 안내의 등록 양식 연결');
  });

  // 복무 기록 — 2026-12-15 설정 리메이크(사용자 결정): 전 소속·출신·계측값 표·자격 절(추천)을 뺐다. 사용자 설정 셋(정신 이상 수치·마지막 서명·시민 등급)만 남고, 정신 이상 수치·테이커 관찰·털이 천막 줄은 7절 '피탈자 교전 규칙'으로 옮겼다.
  check('register-service-record', () => {
    const guide = context.ProjectCurseCommunityGuide?.guide?.sections || [];
    assert.ok(!guide.some((section) => ['service', 'origin'].includes(section.id)), '전 소속·출신 안내 없음');
    const doc = context.ProjectCurseArchiveDocuments?.documents?.NHC_Manual_891219;
    assert.ok(!doc?.sections?.some((item) => ['복무 기록과 계측값', '현장 자격과 특기'].includes(item.title)), '계측값·자격 절 없음');
    const rule = doc?.sections?.find((item) => item.title === '피탈자 교전 규칙')?.items || [];
    assert.ok(rule.some((t) => t.includes('정신 이상 수치는') && t.includes('0–29면 통과') && t.includes('60 이상')), '정신 이상 수치 기준(7절)');
    assert.ok(rule.some((t) => t.includes('30분 동안 지켜본다')), '테이커 30분 관찰(7절)');
    assert.ok(rule.some((t) => t.includes('털이 천막')), '털이 천막(7절)');
    assert.ok(/n >= 60 \? '격리 재검사' : n >= 30 \? '재검사' : '통과'/.test(manual), '정신 이상 수치 경계값이 교범과 같다');
    assert.equal(doc?.sections?.find((item) => item.title === '마지막 처치 — Last Light')?.lastSign?.length, 3, '마지막 서명 셋');
    assert.equal(context.ProjectCurseCommunityGuide?.register?.citizen?.length, 5, '시민 등급 다섯');
    assert.ok(manual.includes("section('마지막 처치 — Last Light')") && manual.includes('register.citizen'), '양식이 데이터에서 읽는다');
    assert.ok(!["name: 'unit'", "name: 'skill'", 'fit-', "name: 'race'", "name: 'origin'", "name: 'pair'"].some((needle) => manual.includes(needle)), '뺀 칸이 다시 없다');
    assert.ok(card.includes('function drawService') && card.includes('[0.3, 0.6]') && card.includes('serviceFilename') && !card.includes('[0.7, 0.9]'), '복무 기록 그림');
  });

  // 2026-12-15 설정 리메이크(사용자 결정): 교전 보고서·분대 편성표·편지·계약서·면담 기록(추천 양식)을 뺐다. 자캐 등록 탭에는 등록증만 남는다.
  check('register-only-form', () => {
    assert.equal(context.ProjectCurseCommunityGuide?.forms, undefined, '양식 값 묶음 없음');
    assert.equal(context.ProjectCurseCommunityGuide?.hub?.forms?.length, 1, '자캐 거점 양식 하나');
    assert.ok(manual.includes('register: [registerPanel()]'), '자캐 등록 탭에 등록증만');
    assert.ok(!/function (reportPanel|squadPanel|letterPanel|contractPanel|interviewPanel)\(/.test(manual), '뺀 양식 함수 없음');
    assert.ok(!/function (drawReport|drawSquad|drawLetter|drawDoc|sheetNo)\(/.test(card), '뺀 양식 그림 없음');
    assert.ok(manual.includes('[drawTimer, stampTimer, focusTimer]'), '떠날 때 타이머 정리');
  });
}
