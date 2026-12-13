// Project Curse 6 — 2042년 단말에 따로 등록된 인물. 2006년 명부(personnel-data.js)와 섞지 않는다.
// 근거: 사용자 설정글(2026-09-13 ~ 2026-09-22). 2026-09-24 사용자가 인물 기록 반영을 승인했다.
// 설정글에 없는 사실은 적지 않는다. 확인되지 않은 연결과 연대는 limits에 남긴다.
// 2026-09-25 카카오스토리 설정글 대조 반영(사용자 추천안 승인): 우시노다교 사도 7명(그림 설명의 교단 명단), N.H.C 대원 5명,
// 히라에스의 제3사도 표기(같은 날 사용자가 커네빈과 같은 인물로 확인), 미카게 시오리의 어머니 구절.
// 같은 날 사용자가 보낸 설정글로 카미시로 슈이치('집어삼키는 불꽃'의 지도자)를 더했다.
(function (root) {
  'use strict';

  function freeze(value) {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.values(value).forEach(freeze);
    return Object.freeze(value);
  }

  // 2026-09-25 사용자 채택 인물 사진 — 원작자 설정화의 외형을 따른 인물 재구성. id별로 records에 붙인다.
  const portraits = {
    'tachibana-isamu': {src:'assets/resources/derived/tachibana-isamu-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'폐쇄시설 입구에서 흰 머리의 타치바나 이사무가 두 자루 칼과 내려 든 권총을 지닌 채 보랏빛 틈이 난 그림자 망토 너머로 돌아본다.',caption:'대조용 인물 재구성 스케치다. 그림자의 발현 경위와 잃은 기억의 내용은 확정하지 않는다.'},
    'kagami-itsuki': {src:'assets/resources/derived/kagami-itsuki-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'카가미 이츠키가 어두운 자료실의 열린 문서함 곁에 앉아 민무늬 폴더를 든 채 안경 너머로 돌아본다.',caption:'대조용 인물 재구성 스케치다. 본명과 감사를 맡은 기관, 활동 연도는 확정하지 않는다.'},
    'enrilbani': {src:'assets/resources/derived/enrilbani-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'작은 흰 얼굴면만 드러낸 엔릴바니가 털 망토와 긴 로브를 두르고 보랏빛 연무의 숲에서 그림자 조각을 흩뜨린다.',caption:'대조용 인물 재구성 스케치다. 흰 얼굴면 너머의 실제 얼굴과 육체, 로드좌와의 관계는 확정하지 않는다.'},
    'epoptes': {src:'assets/resources/derived/epoptes-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'긴 머리와 여러 줄 눈을 지닌 에폽테스가 라벤더 창빛 아래 여섯 날개를 펼치고 뼈 손을 모아 앉아 있다.',caption:'「본 자의 서」 제1장의 묘사에 맞춘 인물 재구성 스케치다. 강림이 일어난 때와 장소, 지금도 살아 있는지는 확정하지 않는다.'},
    'kieran-hayward': {src:'assets/resources/derived/kieran-hayward-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'가시 머리와 빈 얼굴의 키어런 헤이워드가 대흑림의 나무 사이에서 긴 발톱 팔을 늘어뜨리고 찢긴 망토를 잡고 있다.',caption:'대조용 인물 재구성 스케치다. 교단 내 정확한 직위와 거점, 의식의 목적은 확정하지 않는다.'},
    'yanan-kes': {src:'assets/resources/derived/yanan-kes-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'투명한 곤충 날개 네 장과 메마른 팔다리를 지닌 야난 케스가 대흑림의 나무 사이에 붉은 장창을 세우고 서 있으며 멀리 성채 입구가 빛난다.',caption:'대조용 인물 재구성 스케치다. 천로교의 교리와 규모, 순회 경로는 확정하지 않는다.'},
    // 2026-09-25 사용자 결정("두 장 모두"): 지금 모습(제3사도 히라에스)이 대표 사진이다. 기사 시절 사진은 아래 formerPortraits로 함께 보인다.
    'kenevin': {src:'assets/resources/derived/kenevin-hiraeth-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'눈을 덮은 검은 가시 조직과 날카로운 이빨의 웃음을 지닌 커네빈(히라에스)이 회청색 망토와 등의 칼을 걸치고, 검은 줄기가 고리를 그리는 지하 통로에서 쇠 컵을 들고 서 있다.',caption:'대조용 인물 재구성 스케치다. 제3사도가 된 경위와 시점, 현재 소재는 확정하지 않는다.'},
    'alullim': {src:'assets/resources/derived/alullim-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'짙은 흑갈색 후드와 민무늬 원판 메달을 한 알룰림이 검붉은 등불이 비추는 계단에 서 있고 뒤 벽에는 두 뿔의 그림자가 드리워져 있다.',caption:'대조용 인물 재구성 스케치다. 얼굴과 정체, 한 존재인지 반복 현상이나 계승 좌석인지는 확정하지 않는다.'},
    'mikage-shiori': {src:'assets/resources/derived/mikage-shiori-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'짙은 머리와 초커를 한 성인 미카게 시오리가 빈 신분증과 부적 카드·인형 장식을 지닌 채 복도에 서 있고, 뒤에는 붉은 눈 하나와 여러 발톱 손을 가진 검붉은 망령이 있다.',caption:'대조용 인물 재구성 스케치다. 아버지의 이름과 사망 경위, 저주의 내용은 확정하지 않는다.'},
    // 2026-09-25 사용자 채택 — 설정화 기반 인물 사진(새 등록 13명)
    'apostle-camille-potier': {src:'assets/resources/derived/apostle-camille-potier-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'연어색 모닥불이 타는 순례 쉼터에서 카미유 포티에가 검붉은 살과 뼈에 덮인 몸으로 피 묻은 웃음을 짓고, 긴 해골 손을 내민 채 가시 돋은 창을 쥐고 있다.',caption:'대조용 인물 재구성 스케치다. 능력과 대가, 활동 시기는 확정하지 않는다.'},
    'apostle-viljar': {src:'assets/resources/derived/apostle-viljar-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'검붉은 해가 낮게 뜬 도시 옥상에서 빌야르가 난간에 팔을 기대 내려다보고, 등 뒤로 검은 파편이 맞물린 날개 두 개가 솟아 있다.',caption:'대조용 인물 재구성 스케치다. 날개의 정체와 능력, 활동 시기는 확정하지 않는다.'},
    'apostle-levente-hambas': {src:'assets/resources/derived/apostle-levente-hambas-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'달이 뜬 해안 절벽에서 검은 후드를 쓴 흰 머리의 레벤테 함바스가 검붉게 썩어 번진 한쪽 눈으로 돌아보고, 긴 손톱의 검붉은 손을 바위에 얹고 있다.',caption:'대조용 인물 재구성 스케치다. 눈과 손이 변한 경위, 활동 시기는 확정하지 않는다.'},
    'apostle-robin': {src:'assets/resources/derived/apostle-robin-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'붉은 빛이 내려오는 계단에 걸터앉은 로빈이 입가로 피를 흘리며 웃고, 어깨와 팔을 뚫고 나온 검은 가시를 붉은 끈이 동여매고 있다.',caption:'대조용 인물 재구성 스케치다. 가시의 정체와 능력, 활동 시기는 확정하지 않는다.'},
    'apostle-kendo': {src:'assets/resources/derived/apostle-kendo-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'무너진 고가도로 아래에서 후드 속 어둠에 흰 눈 두 점만 보이는 켄도가 붕대 감은 손으로 널빤지 같은 대검을 비스듬히 땅에 대고, 등 뒤로 피 묻은 굽은 날이 솟아 있다.',caption:'대조용 인물 재구성 스케치다. 후드 속 얼굴과 능력, 활동 시기는 확정하지 않는다.'},
    'apostle-lisbeth-van-doorn': {src:'assets/resources/derived/apostle-lisbeth-van-doorn-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'라벤더색 불이 켜진 성채의 둥근 돌방에서 긴 은회색 머리의 리스베트 반 도른이 흰 회색 로브를 입고, 가시 돋은 검붉은 한쪽 팔을 드러낸 채 긴 검은 창을 세워 쥐고 있다.',caption:'대조용 인물 재구성 스케치다. 팔을 덮은 가시와 창의 정체, 활동 시기는 확정하지 않는다.'},
    'apostle-meguro-soichiro': {src:'assets/resources/derived/apostle-meguro-soichiro-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'대흑림 외곽 연락소의 처마 아래에서 검은 얼굴에 눈 여섯 개가 열린 메구로 소이치로가 눈 달린 망토를 두르고, 흰 천을 감은 칼과 검붉은 활대를 지니고 있다.',caption:'대조용 인물 재구성 스케치다. 여러 눈의 기능과 능력, 활동 시기는 확정하지 않는다.'},
    'tonari-nakamura': {src:'assets/resources/derived/tonari-nakamura-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'청록 화면 하나가 켜진 임시 지휘소에서 옅은 잿빛 곱슬머리에 안경을 쓴 토나리 나카무라가 회색 후드 망토를 두르고, 먹물 덩굴처럼 풀어진 검은 발톱 팔을 늘어뜨리고 있다.',caption:'대조용 인물 재구성 스케치다. 대가의 내용과 타락자·능력자 분류는 확정하지 않는다.'},
    'hayami': {src:'assets/resources/derived/hayami-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'형광등이 켜진 대기실 문간에서 검은 단발의 하야미가 문틀에 손을 대고 옅게 미소 짓고, 한쪽 눈의 피눈물과 같은 쪽 귀의 피가 목으로 번져 있다.',caption:'대조용 인물 재구성 스케치다. 피의 원인과 부대를 옮긴 이유는 확정하지 않는다.'},
    'shinohara-chiharu': {src:'assets/resources/derived/shinohara-chiharu-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'지하 철문 입구에 기대선 옅은 잿빛 단발의 시노하라 치하루가 입가와 손끝에 피가 묻은 채 손전등으로 핏자국 번진 바닥을 비춘다.',caption:'대조용 인물 재구성 스케치다. 피의 원인과 교전 기록은 확정하지 않는다.'},
    'mizuno-shun': {src:'assets/resources/derived/mizuno-shun-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'흐린 해 질 녘 집결지의 장갑차 옆 보급 상자에 짧은 검은 머리의 미즈노 슌이 걸터앉아 옅게 미소 짓는다.',caption:'대조용 인물 재구성 스케치다. 그림 속 장소와 시각, 리버스 발생 뒤의 생사는 확정하지 않는다.'},
    'ogawa-nao': {src:'assets/resources/derived/ogawa-nao-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'해 질 녘 집결지의 천막 입구에서 전투 헬멧 아래 짙은 갈색 머리를 낮게 묶은 오가와 나오가 카빈을 앞으로 메고 담담하게 미소 짓는다.',caption:'대조용 인물 재구성 스케치다. 그림 속 장소와 시각, 리버스 발생 뒤의 생사는 확정하지 않는다.'},
    'kamishiro-shuichi': {src:'assets/resources/derived/kamishiro-shuichi-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',alt:'라벤더색 불이 켜진 버려진 강당 객석에 둥근 안경의 카미시로 슈이치가 비스듬히 앉아 있고, 한쪽 관자놀이에서 목까지 라벤더색 균열이 이어진다.',caption:'대조용 인물 재구성 스케치다. 다시 세우려는 교단의 이름과 소환 사건은 확정하지 않는다.'}
  };
  // 지난 모습 사진(인물 화면의 두 번째 사진판). era가 사진판 제목이다.
  const formerPortraits = {
    'kenevin': {src:'assets/resources/derived/kenevin-portrait-concept-v1.png',className:'RECONSTRUCTED',label:'PORTRAIT RECONSTRUCTION / 인물 재구성',era:'기사 시절',alt:'해진 녹회색 망토와 황갈색 겉옷의 커네빈이 순례 피난처 벤치에 앉아 긴 창과 어깨짐을 붙들고 어두운 숲 쪽을 본다.',caption:'대조용 인물 재구성 스케치다. 기사 시절의 연대와 장소는 확정하지 않는다.'}
  };
  const withPortraits = (list) => list.map((record) => {
    if (!portraits[record.id] && !formerPortraits[record.id]) return record;
    return { ...record, ...(portraits[record.id] ? { visual: portraits[record.id] } : {}), ...(formerPortraits[record.id] ? { formerVisual: formerPortraits[record.id] } : {}) };
  });

  root.ProjectCursePersonnelAdditions = freeze({
    version: '6.0.0',
    label: '2042 추가 등록',
    intro: '2006년 명부에 없고, 2042년 단말에 따로 올라온 인물들이다. 활동한 때가 기록마다 달라서, 기준 연도를 인물마다 따로 적었다.',
    groups: [
      { id: 'nhc-additional', label: 'N.H.C 대괴이 전투요원', short: 'N.H.C 추가', code: 'NHC', tone: 'field', factionKeys: ['nhc'] },
      { id: 'fhc-education', label: 'F.H.C 교육기관 감사선', short: '교육기관', code: 'FED', tone: 'corporate', factionKeys: ['fhc'] },
      { id: 'ushinoda-figures', label: '우시노다교 수장·예외 존재', short: '우시노다 추가', code: 'USF', tone: 'cult', factionKeys: ['ushinoda'] },
      { id: 'independent-rites', label: '독립 교단·성채권', short: '독립 교단', code: 'IND', tone: 'cult', factionKeys: [] },
      // 2026-11-21 사용자 추천안 승인 — 우시노다교가 무너뜨린 가상 국가의 망명 기관
      { id: 'collapsed-states', label: '무너진 나라 망명 기관', short: '망명 기관', code: 'EXL', tone: 'civilian', factionKeys: [] },
      // 2026-11-21 사용자 추천안 승인 — 무대 도시 카르벤 격리시의 사람들
      { id: 'karven-city', label: '카르벤 격리시', short: '카르벤', code: 'KRV', tone: 'civilian', factionKeys: [] },
      // 2026-11-22 사용자 승인 — 도래자와 프리윌 호송 계약자
      { id: 'arrivals-freewill', label: '도래자와 계약자', short: '도래자·계약', code: 'ARC', tone: 'civilian', factionKeys: [] },
      { id: 'unaffiliated', label: '소속 불명·특수 존재', short: '소속 불명', code: 'UNK', tone: 'civilian', factionKeys: [] }
    ],
    records: withPortraits([
      {
        id: 'tachibana-isamu', name: '타치바나 이사무', aliases: ['아바야'], group: 'nhc-additional',
        role: 'N.H.C 대괴이 전투요원 / 코드명 아바야', status: 'active', certainty: 'listed', registerYear: '연대 미확정',
        unit: 'N.H.C 대괴이 전투요원',
        overview: 'N.H.C에서 괴이를 상대하는 전투요원이다. 두려움이 있던 자리를 그림자가 채운 뒤로, 어떤 괴이 앞에서도 물러서지 않는다고 기록됐다.',
        affiliations: [{ key: 'nhc', label: 'N.H.C', role: '대괴이 전투요원 / 코드명 아바야', certainty: 'listed' }],
        abilitySource: '그림자 — 두려움이 있던 자리를 채움(발현 경로 미확인)',
        abilityCost: '그 대가로 무엇을 잃었는지 본인이 기억하지 못한다.',
        limits: ['그림자가 언제, 어떻게 두려움을 채웠는지는 기록되지 않았다.', '잃은 기억의 범위와 소속 부대는 확인되지 않았다.']
      },
      // 2026-11-21 사용자 추천안 승인 — 무너진 나라 인물 셋(초상은 아직 없음)
      {
        id: 'tabor-lentz', name: '타보르 렌츠', group: 'collapsed-states',
        role: '베스카 망명정부 내무 대리', status: 'active', certainty: 'listed', registerYear: '2042',
        unit: '베스카 망명정부',
        overview: '베스카 망명정부에서 내무 일을 대신 맡고 있다. 격리 구역 안의 타락자도 국민으로 센다는 정책을 지킨다. 매주 수도의 옛 주소로 공문도 보낸다.',
        affiliations: [],
        limits: ['격리 구역 안에 남은 가족의 생사는 확인되지 않았다.', '망명정부는 이웃 나라가 교단의 통행을 눈감았다고 주장한다. 이 주장을 두고 본인이 한 진술은 기록되지 않았다.']
      },
      {
        id: 'irena-volt', name: '이레나 볼트', group: 'collapsed-states',
        role: '공석 구역 망명 대표단장', status: 'active', certainty: 'listed', registerYear: '2042',
        unit: '공석 구역 망명 대표단',
        overview: '공석 구역 망명 대표단을 이끈다. 신임장의 나라 이름 칸은 비어 있다. 그런데 본인은 고향을 에델라로 기억한다. 서명할 때마다 나라 이름 철자도 다르게 남는다.',
        affiliations: [],
        limits: ['서명 철자가 달라지는 원인도, 그림자교 표식과의 관계도 확인되지 않았다.', '대표단의 의석과 발언권은 그대로 남아 있지만, 국민의 난민 지위는 정해지지 않았다.']
      },
      {
        id: 'marcus-eide', name: '마르쿠스 아이데', group: 'nhc-additional',
        role: 'N.H.C 오르비나 포위 지휘소장', status: 'active', certainty: 'listed', registerYear: '2042',
        unit: 'N.H.C 오르비나 포위 지휘소',
        overview: '오르비나 봉쇄 구역의 포위 지휘소를 맡고 있다. 데드존의 혈교 지부가 중재를 제안했지만 거부했다. 결계 안 방송에서 2019년에 돌아오지 않은 정찰조 대원의 목소리가 들렸다는 보고도 받았다.',
        affiliations: [{ key: 'nhc', label: 'N.H.C', role: '오르비나 포위 지휘소장', certainty: 'listed' }],
        limits: ['방송 속 목소리가 실제 대원인지는 확인되지 않았다.', '중재 거부가 본인 판단인지 상부 지시인지는 기록되지 않았다.']
      },
      // 2026-11-21 사용자 추천안 승인 — 카르벤 격리시 사람 셋(초상은 아직 없음)
      {
        id: 'karven-undertaker', name: '굴뚝구 장례 대행인', group: 'karven-city',
        role: '카르벤 굴뚝구 장례 대행인 / 회수 일지 작성자', status: 'unknown', certainty: 'partial', registerYear: '2042',
        unit: '굴뚝구 장례 대행소',
        overview: '소각 대기실에서 남 대신 차례를 지켜 주는 일을 한다. S.I.D 사회 기록반이 거둬들인 일지를 쓴 사람이다. 일지는 북문에서 기억 대조를 받기 하루 전인 2042년 11월 30일에 끝난다.',
        affiliations: [],
        limits: ['이름은 기록반이 지웠다.', '북문 대조를 통과했는지는 기록되지 않았다.']
      },
      {
        id: 'eskil-bran', name: '에스킬 브란', group: 'karven-city',
        role: 'S.I.D 대조관 / 카르벤 북문 기억 대조실', status: 'active', certainty: 'listed', registerYear: '2042',
        unit: 'S.I.D 카르벤 북문 대조실',
        overview: '카르벤 북문에서 기억을 맞춰 보는 대조실을 맡고 있다. 머뭇거림 없이 답하면 오히려 신분을 속였다고 의심하는 기준도 그가 들였다. 2041년 8월 19일 밤 근무표에 이름이 있다.',
        affiliations: [{ key: 'sid', label: 'S.I.D', role: '대조관 / 카르벤 북문', certainty: 'listed' }],
        limits: ['그 밤 대조 없이 통과시킨 사람이 있었는지는 확인되지 않았다. 장부에서 그 쪽이 빠져 있기 때문이다.', '대조 기준을 누가 처음 만들었는지는 기록되지 않았다.']
      },
      {
        id: 'third-announcer', name: '세 번째 아나운서', aliases: ['WNT-05'], group: 'karven-city',
        role: '공영 방송 아나운서 / 수배 WNT-05', status: 'unknown', certainty: 'unresolved', registerYear: '2041',
        unit: '카르벤 권역 공영 방송',
        overview: '카르벤 권역 공영 방송에서 표준 문안을 읽던 아나운서다. 2041년 8월 19일 밤, 항구구 임시 송출에서 표준 문안에 없는 방송이 나갔다. 그 방송을 이 사람이 했다는 판단이 있다. 실명은 수배 규정에 따라 쓰지 않는다.',
        affiliations: [],
        limits: ['방송한 사람이 이 사람인지는 목소리 대조로만 추정됐다.', '방송 뒤의 행방은 확인되지 않았다.']
      },
      {
        id: 'kagami-itsuki', name: '카가미 이츠키', group: 'fhc-education',
        role: 'F.H.C 교육기관 내부감사관', status: 'unknown', certainty: 'partial', registerYear: '연대 미확정',
        unit: 'F.H.C 교육기관 내부감사',
        overview: 'F.H.C 교육기관의 내부 감사를 맡는다고 기록됐다. 그런데 어느 기관도 본명을 알지 못한다.',
        affiliations: [{ key: 'fhc', label: 'F.H.C', role: '교육기관 내부감사관', certainty: 'partial' }],
        limits: ['카가미 이츠키가 본명인지 확인되지 않았다.', '감사를 맡은 기관과 활동 연도는 기록되지 않았다.']
      },
      {
        id: 'enrilbani', name: '엔릴바니', group: 'ushinoda-figures',
        role: '그림자교 수장', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 그림자 파벌',
        overview: '그림자교의 수장이다. 그림자의 힘에 처음 도달한 존재이자 어둠 속을 다스리는 왕으로 불린다.',
        affiliations: [
          { key: 'shadow-cult', label: '그림자교', role: '수장', certainty: 'listed' },
          { key: 'ushinoda', label: '우시노다교', role: '그림자 파벌', certainty: 'listed' }
        ],
        limits: ['"그림자의 힘에 처음 도달했다"는 말이 시간 순서를 적은 기록인지, 교단 칭호인지는 확인되지 않았다.', '수장 자리가 계보상 로드좌와 같은 자리인지는 아직 모른다.']
      },
      {
        id: 'alullim', name: '알룰림', group: 'ushinoda-figures',
        role: '우시노다교 제1사도', status: 'unknown', certainty: 'unresolved', registerYear: '교단 창설 이전부터',
        unit: '우시노다교 / 세 파벌의 사도 정원 밖',
        overview: '교단 기록이 첫 번째 사도를 부르는 이름이다. 교단이 세워지기 전부터 기록에 나타난다. 세 파벌의 권능을 모두 쓰지만, 어느 파벌의 사도 정원에도 들지 않는 존재로 기록됐다.',
        affiliations: [
          { key: 'first-apostle', label: '첫 번째 사도', role: '기록명 알룰림', certainty: 'listed' },
          { key: 'ushinoda', label: '우시노다교', role: '제1사도 / 정원 밖', certainty: 'listed' }
        ],
        relationships: [{ target: 'apostle-luke-eugene', relation: '제1석 주장자로 기록된 인물이다. 알룰림과의 관계는 확인되지 않았다.', certainty: 'unresolved' }],
        limits: ['알룰림이 한 존재의 이름인지, 시대마다 되풀이되는 현상이나 계승 좌석의 이름인지는 결정 대기 상태다.']
      },
      {
        id: 'epoptes', name: '에폽테스', aliases: ['본 자'], group: 'independent-rites',
        role: "소규모 교단 '천사의 내장'의 숭배 대상", status: 'unknown', certainty: 'unresolved', registerYear: '암흑시대 전승',
        unit: '천사의 내장',
        overview: '먼 암흑시대에 천사의 강림을 보고도 살아남았다고 전해지는 존재다. 그 대가로 날개와 눈을 얻었다고 한다. 교단 경전 「본 자의 서」는 에폽테스를 "본 자"라고 부른다.',
        notes: ['천사의 내장은 작은 교단이다. 혈맹의 공통 서약을 거부한 교단 가운데 하나로 기록돼 있다.', '「본 자의 서」 필사본은 세계 기록 「천사 강림과 「본 자의 서」」에 실려 있다.'],
        limits: ['강림이 언제 어디서 있었는지, 에폽테스가 지금도 존재하는지는 확인되지 않았다.', '날개와 눈에 관한 서술은 교단 경전과 전승에 근거한다.']
      },
      {
        id: 'kieran-hayward', name: '키어런 헤이워드', group: 'independent-rites',
        role: '삼림계 교단 관리자', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '삼림계 교단',
        overview: '삼림계 교단의 관리자로 기록됐다. 이 교단은 대흑림에서 나무와 풀에 얽힌 의식을 치르고 길 표식을 지키는 집단 가운데 하나다.',
        limits: ['관리하는 거점의 위치와 교단 안의 정확한 직위는 기록되지 않았다.', '삼림계 교단의 의식 목적은 확인되지 않았다.']
      },
      {
        id: 'yanan-kes', name: '야난 케스', group: 'independent-rites',
        role: '천로교 도행자(道行者) / 대흑림 성채권 순회', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '천로교',
        overview: '천로교의 도행자로, 대흑림 성채권을 돌아다닌다고 기록됐다.',
        limits: ['천로교의 교리와 규모, 순회 경로는 기록되지 않았다.', '천로교와 우시노다교 세 파벌의 관계는 확인되지 않았다.']
      },
      // 2026-09-25 사용자 제공 설정글 — 카미시로 슈이치와 '집어삼키는 불꽃'. 세력 항목은 만들지 않고 이 기록에만 싣는다.
      {
        id: 'kamishiro-shuichi', name: '카미시로 슈이치', group: 'independent-rites',
        role: "'집어삼키는 불꽃'의 지도자", status: 'active', certainty: 'listed', registerYear: '연대 미확정',
        unit: '집어삼키는 불꽃',
        overview: "집어삼키는 불꽃이라는 무리를 이끌며, 멸망한 교단을 다시 세우려 한다. 신적 존재가 소환된 사건으로 자유를 얻었지만, 같은 사건에서 딸을 잃었다. 그래도 새로운 신세계에서 딸을 다시 만나리라 굳게 믿어 절망하지 않는다.",
        limits: ['다시 세우려는 교단의 이름도, 그 교단이 어떻게 멸망했는지도 기록되지 않았다.', '소환된 신적 존재가 무엇인지, 소환이 언제 어디서 있었는지는 기록되지 않았다.', '무엇으로부터 자유를 얻었는지와 딸의 이름은 기록되지 않았다.', "'새로운 신세계'가 무엇을 가리키는지는 확인되지 않았다."]
      },
      {
        id: 'mikage-shiori', name: '미카게 시오리', group: 'unaffiliated',
        role: '소속 불명의 특수 존재', status: 'unknown', certainty: 'partial', registerYear: '연대 미확정',
        overview: '추악한 망령이 곁에 머무는 것을 허락한 인물로 기록됐다. 그 망령은 시오리가 여섯 살 때 세상을 떠난 아버지의 뒤틀린 영혼이다. 시오리는 그 영혼에게 저주받았다고 전해진다.',
        // 2026-09-24 사용자 확인: 설정글 「사랑스런 아빠」의 화자가 미카게 시오리다.
        background: [
          '아버지는 S.I.D에서 인정받던 조사관이었다. 시오리가 여섯 살이 되던 해 세상을 떠났다.',
          '일곱 살 무렵, 떠난 아버지가 곁에 남아 있다는 것을 처음 알았다. 아버지는 아무 말 없이 다가왔고, 시오리가 울음을 터뜨리면 조용히 모습을 감췄다.',
          '어른이 된 뒤에도 아버지는 곁에 머문다. 손을 내밀 수도 말을 걸 수도 없지만, 지금도 가끔 아무 말 없이 다가온다.'
        ],
        notes: ['본인 구술: "그날 내가 울었던 이유는 두려움 때문만은 아니었다. 다시는 함께할 수 없다는 사실이 너무 슬펐던 것이다."', '생전의 아버지는 숨바꼭질을 좋아했고, 숨을 때마다 찾을 수 있도록 작은 힌트를 남겼다고 한다.', '본인 구술: "그래도 끝까지 나와 엄마를 지켜 주고 싶었던 게 아닐까."'],
        limits: ['아버지의 이름과 어떻게 죽었는지, 영혼이 왜 뒤틀렸는지는 기록되지 않았다.', '어머니의 이름과 지금 어디 있는지는 기록되지 않았다.', '저주의 내용과 능력이 있는지, 지금의 소속은 확인되지 않았다.']
      },
      {
        id: 'kenevin', name: '커네빈', aliases: ['히라에스', 'Hiraeth'], group: 'ushinoda-figures',
        role: '우시노다교 제3사도 / 암흑시대의 잊힌 기사', status: 'unknown', certainty: 'partial', registerYear: '암흑시대 전승',
        unit: '우시노다교 / 교단 명단의 제3사도',
        overview: '먼 암흑시대에 이신(異神)에 맞서 성벽에 섰던 기사로 전해진다. 지금은 히라에스라고 불리는, 전혀 다른 존재가 됐다. 기사였던 시절을 기억하는 이는 이제 아무도 남아 있지 않다.',
        notes: ['우시노다를 주군이라 부르는 화자의 구술이 있다. 이 구술은 히라에스를 우시노다에게 검을 겨눈 인간 전사로 기억한다. 고향에 아내와 어린 아들이 있었다고도 전한다.', '히라에스는 돌아갈 수 없는 고향과 과거를 향한 그리움을 뜻하는 웨일스어다.', '구술 전문은 세계 기록 「외신 강림과 성벽의 저항」에 실려 있다.'],
        // 2026-09-25 사용자 확인("히라에스는 동일인물"): 교단 명단의 제3사도 히라에스가 커네빈이다. 제3사도가 된 경위는 기록되지 않았다.
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제3사도(교단 명단)', certainty: 'listed' }],
        limits: ['기사가 언제, 어떻게 지금의 존재로 바뀌었는지는 기록되지 않았다.', '우시노다에게 검을 겨눈 기사가 언제, 어떻게 우시노다교 제3사도가 됐는지는 기록되지 않았다.', '지금 있는 곳과 적인지 아닌지는 확인되지 않았다.']
      },
      // 2026-09-25 사용자 승인(추천안): 교단 명단의 우시노다교 사도 7명. 이름과 번호만 기록됐다.
      // 같은 날 사용자 결정("새 명단을 지금 사도로"): 지금의 사도 배치는 이 교단 명단을 따른다. 2006년 명부의 같은 번호 사도 8명은 인물 정리 때 명부에서 뺐다(정사 대장 '인물 정리').
      {
        id: 'apostle-camille-potier', name: '카미유 포티에', group: 'ushinoda-figures',
        role: '우시노다교 제2사도', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 / 교단 명단의 제2사도',
        overview: '우시노다교 교단 명단에 제2사도로 적힌 이름이다.',
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제2사도(교단 명단)', certainty: 'listed' }],
        limits: ['제2사도라는 번호가 세 파벌의 로드좌·사도석과 어떻게 이어지는지는 기록되지 않았다.', '설정화의 살과 뼈에 덮인 몸이 변질인지 능력의 대가인지는 기록되지 않았다. 파벌과 활동 시기도 남지 않았다.']
      },
      {
        id: 'apostle-viljar', name: '빌야르', group: 'ushinoda-figures',
        role: '우시노다교 제4사도', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 / 교단 명단의 제4사도',
        overview: '우시노다교 교단 명단에 제4사도로 적힌 이름이다.',
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제4사도(교단 명단)', certainty: 'listed' }],
        limits: ['제4사도라는 번호가 세 파벌의 로드좌·사도석과 어떻게 이어지는지는 기록되지 않았다.', '등의 검은 파편 날개가 무엇인지, 어떤 능력과 대가를 지녔는지는 기록되지 않았다. 파벌과 활동 시기도 남지 않았다.']
      },
      {
        id: 'apostle-levente-hambas', name: '레벤테 함바스', group: 'ushinoda-figures',
        role: '우시노다교 제5사도', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 / 교단 명단의 제5사도',
        overview: '우시노다교 교단 명단에 제5사도로 적힌 이름이다.',
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제5사도(교단 명단)', certainty: 'listed' }],
        limits: ['제5사도라는 번호가 세 파벌의 로드좌·사도석과 어떻게 이어지는지는 기록되지 않았다.', '한쪽 눈과 손이 언제 어떻게 변했는지는 기록되지 않았다. 파벌과 활동 시기도 남지 않았다.']
      },
      {
        id: 'apostle-robin', name: '로빈', group: 'ushinoda-figures',
        role: '우시노다교 제6사도', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 / 교단 명단의 제6사도',
        overview: '우시노다교 교단 명단에 제6사도로 적힌 이름이다.',
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제6사도(교단 명단)', certainty: 'listed' }],
        limits: ['제6사도라는 번호가 세 파벌의 로드좌·사도석과 어떻게 이어지는지는 기록되지 않았다.', '어깨와 팔을 뚫고 나온 가시가 무엇인지, 붉은 끈으로 묶어 둔 까닭은 기록되지 않았다. 파벌과 활동 시기도 남지 않았다.']
      },
      {
        id: 'apostle-kendo', name: '켄도', group: 'ushinoda-figures',
        role: '우시노다교 제7사도', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 / 교단 명단의 제7사도',
        overview: '우시노다교 교단 명단에 제7사도로 적힌 이름이다.',
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제7사도(교단 명단)', certainty: 'listed' }],
        limits: ['제7사도라는 번호가 세 파벌의 로드좌·사도석과 어떻게 이어지는지는 기록되지 않았다.', '후드 속 얼굴과 능력, 대가는 기록되지 않았다. 파벌과 활동 시기도 남지 않았다.']
      },
      {
        id: 'apostle-lisbeth-van-doorn', name: '리스베트 반 도른', group: 'ushinoda-figures',
        role: '우시노다교 제8사도', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 / 교단 명단의 제8사도',
        overview: '우시노다교 교단 명단에 제8사도로 적힌 이름이다.',
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제8사도(교단 명단)', certainty: 'listed' }],
        limits: ['제8사도라는 번호가 세 파벌의 로드좌·사도석과 어떻게 이어지는지는 기록되지 않았다.', '가시 돋은 팔과 긴 창의 정체, 능력의 대가는 기록되지 않았다. 파벌과 활동 시기도 남지 않았다.']
      },
      {
        id: 'apostle-meguro-soichiro', name: '메구로 소이치로', group: 'ushinoda-figures',
        role: '우시노다교 제9사도', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: '우시노다교 / 교단 명단의 제9사도',
        overview: '우시노다교 교단 명단에 제9사도로 적힌 이름이다.',
        affiliations: [{ key: 'ushinoda', label: '우시노다교', role: '제9사도(교단 명단)', certainty: 'listed' }],
        limits: ['제9사도라는 번호가 세 파벌의 로드좌·사도석과 어떻게 이어지는지는 기록되지 않았다.', '여섯 눈이 무엇을 보는지, 어떤 대가를 치렀는지는 기록되지 않았다. 파벌과 활동 시기도 남지 않았다.']
      },
      // 2026-09-25 사용자 승인(추천안): N.H.C 대원 5명. 제1·제2타격부대와 카게무샤 프로젝트는 세력 분석 N.H.C에 적었다.
      {
        id: 'tonari-nakamura', name: '토나리 나카무라', group: 'nhc-additional',
        role: 'N.H.C 제2타격부대 지휘관', status: 'active', certainty: 'listed', registerYear: '연대 미확정',
        unit: 'N.H.C 제2타격부대',
        overview: 'N.H.C 제2타격부대의 지휘관이다. 인공 리버스 현상으로 타락을 몸에 융합해, 몸을 강하게 만드는 데 성공한 사례로 기록됐다.',
        affiliations: [{ key: 'nhc', label: 'N.H.C', role: '제2타격부대 지휘관', certainty: 'listed' }],
        abilitySource: '인공 리버스 현상을 통한 타락 융합·신체 강화',
        abilityCost: '대가의 내용은 기록되지 않았다.',
        limits: ['타락자와 능력자 가운데 어느 분류인지 판정되지 않았다.', '인공 리버스 현상을 누가 언제 일으켰는지는 확인되지 않았다. 보호 기록 「종교」에 적힌 융합성 타락과 같은 과정인지도 아직 모른다.']
      },
      {
        id: 'hayami', name: '하야미', group: 'nhc-additional',
        role: 'N.H.C 제2타격부대 부관', status: 'active', certainty: 'listed', registerYear: '연대 미확정',
        unit: 'N.H.C 제2타격부대',
        overview: 'N.H.C 제1타격부대 부관으로 있다가 제2타격부대 부관으로 옮겼다. 카게무샤 프로젝트는 괴이와 싸울 정예 병사를 기른다. 하야미는 여기서 대괴이 전투부대에 알맞다는 판정을 받았다.',
        affiliations: [{ key: 'nhc', label: 'N.H.C', role: '제2타격부대 부관 / 전 제1타격부대 부관', certainty: 'listed' }],
        relationships: [{ target: 'tonari-nakamura', relation: '제2타격부대의 지휘관이다.', certainty: 'listed' }],
        limits: ['성과 이름 가운데 한쪽만 기록됐다.', '부대를 옮긴 때와 이유, 카게무샤 프로젝트를 누가 운영하고 어떤 기준으로 뽑는지는 확인되지 않았다.']
      },
      {
        id: 'shinohara-chiharu', name: '시노하라 치하루', group: 'nhc-additional',
        role: 'N.H.C 제2타격부대 선행정찰병', status: 'active', certainty: 'listed', registerYear: '연대 미확정',
        unit: 'N.H.C 제2타격부대',
        overview: '괴이가 나오는 지역에 먼저 들어가 살피고 길을 트는 N.H.C 대괴이 전투요원이다.',
        affiliations: [{ key: 'nhc', label: 'N.H.C', role: '제2타격부대 선행정찰병', certainty: 'listed' }],
        relationships: [{ target: 'tonari-nakamura', relation: '제2타격부대의 지휘관이다.', certainty: 'listed' }],
        limits: ['활동 시기와 교전 기록은 확인되지 않았다.']
      },
      {
        id: 'mizuno-shun', name: '미즈노 슌', group: 'nhc-additional',
        role: 'N.H.C 전선 대원', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: 'N.H.C 전선 대원',
        overview: '리버스가 일어나기 30분 전에 찍힌 사진에 오가와 나오와 함께 남은 N.H.C 대원이다. 사진을 찍을 때 21세였다.',
        affiliations: [{ key: 'nhc', label: 'N.H.C', role: '전선 대원', certainty: 'listed' }],
        relationships: [{ target: 'ogawa-nao', relation: '같은 사진에 함께 찍힌 대원이다.', certainty: 'listed' }],
        limits: ['사진이 찍힌 장소와 날짜, 뒤이어 일어난 리버스가 어떤 사건인지는 기록되지 않았다.', '리버스 발생 뒤의 생사와 소재는 확인되지 않았다.']
      },
      {
        id: 'ogawa-nao', name: '오가와 나오', group: 'nhc-additional',
        role: 'N.H.C 전선 대원', status: 'unknown', certainty: 'listed', registerYear: '연대 미확정',
        unit: 'N.H.C 전선 대원',
        overview: '리버스가 일어나기 30분 전에 찍힌 사진에 미즈노 슌과 함께 남은 N.H.C 대원이다. 사진을 찍을 때 22세였다.',
        affiliations: [{ key: 'nhc', label: 'N.H.C', role: '전선 대원', certainty: 'listed' }],
        relationships: [{ target: 'mizuno-shun', relation: '같은 사진에 함께 찍힌 대원이다.', certainty: 'listed' }],
        limits: ['사진이 찍힌 장소와 날짜, 뒤이어 일어난 리버스가 어떤 사건인지는 기록되지 않았다.', '리버스 발생 뒤의 생사와 소재는 확인되지 않았다.']
      },
      // 2026-11-22 사용자 승인 — 정사에 기록된 도래자와 프리윌 호송 매복 인물 셋
      {
        id: 'arrival-guide-register-001', name: '등록부 제1호 길손', group: 'arrivals-freewill',
        role: '도래자(길손) / U.A.C 도래자 등록부 제1호', status: 'unknown', certainty: 'listed', registerYear: '2016',
        unit: 'U.A.C 도래자 등록부',
        overview: '2016년 대흑림 성채 문 앞에 나타난 도래자다. 처음으로 이름 계약을 맺고, 성채 피난로를 안내하는 일을 맡았다. 맡긴 이름은 등록부에 봉인됐다. 그래서 여기에는 이름 대신 등록 번호를 적었다.',
        affiliations: [{ key: 'uac', label: 'U.A.C', role: '도래자 등록부 제1호', certainty: 'listed' }],
        limits: ['측량대 장비를 어떻게 얻었는지는 확인되지 않았다.', '지금까지 몇 개의 길을 잊었는지는 알려지지 않았다.']
      },
      {
        id: 'lantern-alley-memilmuk-owner', name: '등불 골목 메밀묵집 주인', group: 'arrivals-freewill',
        role: '도래자(도깨비) / 메밀묵집 주인·씨름판 심판', status: 'active', certainty: 'partial', registerYear: '비공개',
        unit: '카르벤 항구구 등불 골목',
        overview: '등불 골목에서 메밀묵 가게를 하는데, 값은 내기로 받는다. 골목 끝 씨름판에서는 심판을 본다. 웃음이 줄었다는 이웃 진술이 있다.',
        affiliations: [{ key: 'uac', label: 'U.A.C', role: '도래자 등록', certainty: 'listed' }],
        limits: ['웃음이 줄었다는 평가는 이웃 진술로만 남아 있다.', '등록 해와 맡긴 이름은 등록부에 기록돼 있으나 공개되지 않는다.']
      },
      {
        id: 'eimund-varkel', name: '에이문드 바르켈', group: 'arrivals-freewill',
        role: '프리윌 호송 분대장', status: 'unknown', certainty: 'listed', registerYear: '2038',
        unit: '프리윌 호송선 2',
        overview: '2038년 11월 14일 북해 연료선 호송 매복에서 프리윌 호송선 2를 지휘했다. 04:09 연료선과 고속정 사이로 들어갔다.',
        affiliations: [
          { key: 'freewill', label: '프리윌', role: '호송선 2 분대장', certainty: 'listed' },
          { key: 'nhc', label: 'N.H.C', role: '전 해상 차단선 근무', certainty: 'listed' }
        ],
        limits: ['고속정의 소속은 확인되지 않았다.', '호송 매복 이후의 생사와 소재는 알려지지 않았다.']
      },
      // 2026-11-28 사용자 캐릭터(사용자 설정글 090-TK, 현실 버전 승인) — 실명은 호명 위험으로 가린다.
      {
        id: 'roden', name: '로덴', aliases: ['크로우'], group: 'arrivals-freewill',
        role: '프리윌 계약 부대 하운드울프 지휘 / 전 N.H.C 레이븐 작전팀 팀장', status: 'active', certainty: 'listed', registerYear: '2042',
        unit: '프리윌 하운드울프',
        overview: '위버멘시 1세대 그림자 계열 가운데 기록상 살아 있는 몇 안 되는 사람이다. 1971년생으로 2042년에 71세지만, 몸은 30세 전후에서 늙지 않았다. N.H.C 레이븐 작전팀을 이끌다가 2033년 관측 자격을 잃고 현장 복무에서 해제됐다. 그 뒤 프리윌로 옮겨 계약 부대 하운드울프를 꾸렸다. 실명은 이름을 불러 대답하게 만들 위험이 있어 기록에서 가렸다.',
        affiliations: [
          { key: 'freewill', label: '프리윌', role: '계약 부대 하운드울프 창설·지휘', certainty: 'listed' },
          { key: 'nhc', label: 'N.H.C', role: '전 레이븐 작전팀 팀장(대령) / 코드네임 크로우 — 2033년 현장 복무 해제', certainty: 'listed' }
        ],
        abilitySource: '위버멘시 그림자 계열 이식 — 형체 없는 그림자형·유령형 괴이를 맨손이나 대검으로 직접 친다. 반응 0.15초, 통증 차단, 약한 빛에서 보는 눈은 커스 테크놀로지 인체 강화다.',
        abilityCost: '그림자 권능을 쓸 때마다 이름 하나가 빠진다(한 작전 세 번이 팀 규칙). EGORIN을 정해진 날마다 맞고, 흉곽 안의 소각 장치 열쇠는 대원 두 명이 나눠 가진다.',
        limits: ['왜 40년 가까이 버텼는지는 확인되지 않았다.', '이식 시기와 프리윌로 옮긴 뒤의 EGORIN 공급선은 기록에서 지워졌다.', '"탄환이 느리게 보인다"는 본인 진술은 따로 확인되지 않아 등록하지 않았다.']
      }
    ])
  });
})(window);
