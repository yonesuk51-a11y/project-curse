// Project Curse 5.48.1 — visual evidence provenance, Korean status labels, comparison pairs and resolver.
(function(root){
  'use strict';

  const classes=Object.freeze({
    ORIGINAL:Object.freeze({label:'원본 보존',tone:'original',description:'원본 출처 계열에서 회수된 기록 자산'}),
    STABILIZED:Object.freeze({label:'열람 보정본',tone:'stabilized',description:'원본을 보존한 채 열람을 위해 보정한 파생본'}),
    RECONSTRUCTED:Object.freeze({label:'복원 추정',tone:'reconstructed',description:'소실 장면을 설정과 증언을 바탕으로 재구성한 이미지'}),
    UNVERIFIED:Object.freeze({label:'출처 대조 대기',tone:'unverified',description:'기존 기록 자산이지만 원본 계보가 아직 대조되지 않은 이미지'})
  });

  const normalize=src=>String(src||'').replace(/\\/g,'/').replace(/^(?:\.\.\/)+/,'').replace(/^\//,'').split(/[?#]/)[0];
  const known=Object.freeze({
    'assets/resources/derived/great-black-forest_reconstructed-v1.png':Object.freeze({
      assetId:'VEA-GBF-R01',className:'RECONSTRUCTED',source:'Project Curse 설정 브리프 기반 시각 재구성',date:'2026-08-16',integrity:'SYNTHETIC REFERENCE',originalState:'missing',handling:'원본 촬영 기록은 지금 올라와 있지 않다. 실제 원본이 들어오면 지우지 않고, 맞춰 볼 자료로 잇는다.'
    }),
    'assets/resources/derived/dead-zone-pilgrimage_reconstructed-v1.png':Object.freeze({
      assetId:'VEA-DZ-R01',className:'RECONSTRUCTED',source:'Project Curse 데드존 순례 브리프 기반 시각 재구성',date:'2026-08-16',integrity:'SYNTHETIC REFERENCE',originalState:'missing',handling:'지금 남아 있는 원본이 아닌 재구성 이미지다. 원본을 손에 넣으면 이 항목의 comparison에 넣는다.'
    }),
    'assets/resources/derived/project-curse-world-keyart-concept-v1.png':Object.freeze({
      assetId:'VEA-PC-KEY-01',className:'RECONSTRUCTED',source:'Project Curse 세계관·권역 브리프 기반 편집 키아트',date:'2026-08-23',integrity:'EDITORIAL SYNTHETIC',originalState:'missing',handling:'단말 방향을 소개하는 편집 이미지다. 사건 원본, 감시 화면 또는 지리 증거로 사용하지 않는다.'
    }),
    'assets/resources/derived/great-black-forest-unlit-fortress-bell-concept-v1.png':Object.freeze({
      assetId:'VEA-GBF-BELL-01',className:'RECONSTRUCTED',source:'대흑림 성채 귀환자 증언 기반 분석 재구성',date:'2026-08-23',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'여러 증언의 종 나르는 장면을 하나로 합쳤다. 특정 성채나 순례단의 원본 기록으로 취급하지 않는다.'
    }),
    'assets/resources/derived/checkpoint-07-five-thermal-concept-v1.png':Object.freeze({
      assetId:'VEA-DZ-CP07-01',className:'RECONSTRUCTED',source:'검문소 07 열상 기록·심사 증언 기반 분석 재구성',date:'2026-08-23',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'열 신호의 수가 맞지 않는 것을 보여 주는 도식이다. 다섯 번째 신호가 누구인지, 적인지는 가리지 못했다.'
    }),
    'assets/resources/derived/broken-crown-erased-commander-concept-v1.png':Object.freeze({
      assetId:'VEA-BC-CMD-01',className:'RECONSTRUCTED',source:'부서진 왕관 상충 명령 브리프 기반 분석 재구성',date:'2026-08-23',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'신원이 지워진 지휘관과 명령 사본을 상징으로 그렸다. 실제 인물의 외형이나 명령이 진짜인지 증명하지 않는다.'
    }),
    'assets/resources/derived/first-apostle-three-traces-reconstruction-concept-v1.png':Object.freeze({
      assetId:'VEA-AP1-TRACE-01',className:'RECONSTRUCTED',source:'첫 번째 사도 상충 증언·세 권능 흔적 기반 분석 재구성',date:'2026-08-23',integrity:'UNVERIFIED SUBJECT RECONSTRUCTION',originalState:'missing',handling:'타락·피·그림자의 흔적을 한 모습에 겹쳐 놓은 분석 도식이다. 외형, 누구인지, 단일 개체 여부는 아직 확정되지 않았다.'
    }),
    'assets/resources/derived/joint-response-unit-unlisted-eleventh-group-concept-v1.png':Object.freeze({
      assetId:'VEA-JRU-11-01',className:'RECONSTRUCTED',source:'2006년 연말 인원표·회수물 불일치 기반 분석 재구성',date:'2026-08-23',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'열 명의 명부와 빈 열한 번째 자리라는 맞지 않는 기록을 그림으로 옮겼다. 실제 단체사진이나 인원이 더 있다는 증거가 아니다.'
    }),
    'assets/resources/derived/nhc-young-soldiers-forward-base-group-photo-concept-v1.png':Object.freeze({
      assetId:'VEA-NHC-FB-01',className:'RECONSTRUCTED',source:'N.H.C 전진기지 생활기록·인원 명부 기반 분석 재구성',date:'2026-08-23',integrity:'UNVERIFIED PERSONNEL COMPOSITE',originalState:'missing',handling:'서로 다른 때의 인원 기록을 한 장면으로 합쳤다. 실제 단체사진은 아니다. 개인의 생김새, 부대 편제와 소매 표식은 재구성한 쪽이 정했다.'
    }),
    'assets/resources/derived/2005-01-21-ash-crew_001_reconstructed.png':Object.freeze({
      assetId:'VEA-AC-HANDOFF-01',className:'RECONSTRUCTED',source:'2005년 애시 크루 편제·첫 임무 인계 기록 기반 분석 재구성',date:'2026-08-31',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생존자 대피와, 봉인해 거둬 온 물건을 넘기는 일을 나눠 그림으로 옮겼다. 실제 출동 장면은 아니다. 인원의 생김새와 소매 표식, 사상자가 누구인지는 기록에서 가릴 수 없다.'
    }),
    'assets/resources/derived/2036-12-12-central-callsign-loss_001_reconstructed.png':Object.freeze({
      assetId:'VEA-UCS-CALL-01',className:'RECONSTRUCTED',source:'2036년 우시노다 중앙호출명 소실 감청 기록 기반 분석 재구성',date:'2026-08-31',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'아홉 중계지의 무응답과 따로 다시 잡힌 두 수신을 그림으로 옮겼다. 우시노다교가 모두 없어졌는지, 지휘부가 죽었는지, 보낸 쪽이 누구인지는 이 그림으로 판단하지 않는다.'
    }),
    'assets/resources/derived/2038-06-29-sixth-northern-line_001_reconstructed.png':Object.freeze({
      assetId:'VEA-NF-NODE-01',className:'RECONSTRUCTED',source:'2038년 북부 제6차 차단선 전황검토·감시노드 기록 기반 분석 재구성',date:'2026-08-31',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'문 닫은 역에서 감시노드를 흩어 두고 쓰는 모습을 재구성했다. 정확한 전선 위치와 대원 생김새, 적 전력의 총량, 전쟁이 끝났는지는 그림에 담지 않았다.'
    }),
    'assets/resources/derived/2042-10-31-three-night-silence_001_reconstructed.png':Object.freeze({
      assetId:'VEA-SYNC-10-01',className:'RECONSTRUCTED',source:'삼야 무응답 독립시계·타종 장부·검문소 자동기록 기반 분석 재구성',date:'2026-08-31',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'성채 여섯 곳과 검문소 네 곳이 따로 남긴 기록을 맞춰 보는 화면 하나에 놓았다. 두 권역 사이에 통로나 중계망이 있는지, 같은 공간인지, 보낸 쪽이 누구인지는 아직 모른다.'
    }),
    'assets/resources/derived/northern-front-duplicate-signal-reconstruction-concept-v1.png':Object.freeze({
      assetId:'VEA-NF-DUP-01',className:'RECONSTRUCTED',source:'2026년 북부전선 전황검토·복제 구조신호 보고 기반 분석 재구성',date:'2026-08-28',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'복제 구조신호, 흩어 둔 계측 노드, 제3 차단선의 관계를 한 장면에 합쳐 그렸다. 실제 전황 사진은 아니다. 대원의 생김새와 구조를 요청한 사람이 누구인지는 알 수 없다.'
    }),
    'assets/resources/derived/north-sea-blood-lake-blockade-reconstruction-concept-v1.png':Object.freeze({
      assetId:'VEA-NS-BL-01',className:'RECONSTRUCTED',source:'북해 피의 호수 사건·후대 봉쇄 감시 기록 기반 분석 재구성',date:'2026-08-28',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'유닛2의 원래 기록과 훗날의 봉쇄 감시선을 한 장면에 합쳐 그렸다. 실제 현장 사진은 아니다. 인원의 생김새와 호수의 모양은 재구성한 쪽이 정했다.'
    }),
    'assets/resources/derived/dead-zone-silent-interior-map-termination-concept-v1.png':Object.freeze({
      assetId:'VEA-DZ-SI-01',className:'RECONSTRUCTED',source:'데드존 최후 지도국·검은 고속도로·지도 종결선 진술 기반 분석 재구성',date:'2026-08-28',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'무응답 내륙을 두고 엇갈린 진술을 한눈에 보이게 합쳐 그렸다. 실제 항법 사진이나 다닐 수 있는 경로, 내륙 세력의 위치로 쓰지 않는다.'
    }),
    'assets/resources/8bb53a89c3baf48d8e3ac2b180f80d0b.webp':Object.freeze({
      assetId:'VEA-FER-CLS-A',className:'UNVERIFIED',source:'기존 공개 기록 자산 묶음',date:'UNKNOWN',integrity:'LEGACY COPY',originalState:'available',handling:'같은 분류 도식의 Archive ENEX 사본과 픽셀 구성을 맞춰 볼 수 있다.',comparison:Object.freeze({src:'assets/resources/archive-enex/feral-classification/114223e8cf8c8ea96c6d4ffca6cae2ce.webp',label:'ARCHIVE ENEX SOURCE',className:'ORIGINAL',relationship:'DUPLICATE SOURCE CHECK'})
    }),
    'assets/resources/archive-enex/feral-classification/114223e8cf8c8ea96c6d4ffca6cae2ce.webp':Object.freeze({
      assetId:'VEA-FER-CLS-B',className:'ORIGINAL',source:'Archive ENEX / Feral Classification',date:'UNKNOWN',integrity:'SOURCE COPY',originalState:'available',handling:'이미 공개된 기록에 들어 있는 같은 분류도 사본과 맞춰 볼 수 있는 원본 계열 자료다.',comparison:Object.freeze({src:'assets/resources/8bb53a89c3baf48d8e3ac2b180f80d0b.webp',label:'LEGACY ARCHIVE COPY',className:'UNVERIFIED',relationship:'DUPLICATE SOURCE CHECK'})
    }),
    'assets/resources/archive-enex/feral-classification/image-241hs-angel-presence.png':Object.freeze({
      assetId:'VEA-FER-241HS',className:'ORIGINAL',source:'Archive ENEX / IMAGE-241HS',date:'암흑시대 기록 / 정확한 제작 시점 불명',integrity:'SOURCE FRAME',originalState:'available',handling:'보호 기록에 남아 있는 옛 판의 잘린 사본과 나란히 맞춰 볼 수 있다.',comparison:Object.freeze({src:'assets/resources/83d311da1ab7310a567c6023f6151e6c.webp',label:'LEGACY CROPPED COPY',className:'UNVERIFIED',relationship:'SOURCE TO LEGACY CROP'})
    }),
    'assets/resources/83d311da1ab7310a567c6023f6151e6c.webp':Object.freeze({
      assetId:'VEA-CULT-LEGACY-01',className:'UNVERIFIED',source:'Cults_871104 보호 기록 내 구형 사본',date:'UNKNOWN',integrity:'LEGACY CROP',originalState:'available',handling:'원본을 덮어쓰지 않고 IMAGE-241HS Archive ENEX 사본과 비교한다.',comparison:Object.freeze({src:'assets/resources/archive-enex/feral-classification/image-241hs-angel-presence.png',label:'IMAGE-241HS SOURCE',className:'ORIGINAL',relationship:'LEGACY CROP TO SOURCE'})
    }),
    'assets/resources/derived/remake-keyart-checkpoint-07-concept-v2.png':Object.freeze({
      assetId:'VEA-PC-KEY-02',className:'RECONSTRUCTED',source:'검문소 07 귀환 심사 장면을 바탕으로 한 리메이크 편집 키아트',date:'2026-09-24',integrity:'EDITORIAL SYNTHETIC',originalState:'missing',handling:'단말 방향을 소개하는 편집 이미지다. 사건 원본이나 감시 화면으로 쓰지 않는다. 다섯 번째 열원이 누구인지, 적인지 아닌지도 가리지 못했다.'
    }),
    'assets/resources/derived/blood-lake-rite-1986-concept-v2.png':Object.freeze({
      assetId:'VEA-BL-1986-02',className:'RECONSTRUCTED',source:'1986 피의 호수 교단 측 상충 기록 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'교단 쪽 기록에 나오는 부름 장면을 해석해 그린 이미지다. 의식의 원본 장면, 참가자가 누구인지, 호수 위치의 증거로 취급하지 않는다.'
    }),
    'assets/resources/derived/ash-crew-aftermath-concept-v2.png':Object.freeze({
      assetId:'VEA-ASH-02',className:'RECONSTRUCTED',source:'애시 크루 회수·소각 절차 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'N.H.C 현장 교범의 회수·소각 절차를 한 장면으로 묶었다. 어느 현장인지, 사망자와 대원이 누구인지는 그림이 말하지 않는다.'
    }),
    'assets/resources/derived/cpd-screening-line-concept-v2.png':Object.freeze({
      assetId:'VEA-CPD-01',className:'RECONSTRUCTED',source:'C.P.D 민간 분리·선별 절차 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'선별 통로의 절차를 재구성한 장면이다. 어느 검문소인지, 피난민이 누구인지, 표식마다 어떤 판정이 났는지는 기록에 없다.'
    }),
    'assets/resources/derived/civil-child-drill-empty-classroom-concept-v2.png':Object.freeze({
      assetId:'VEA-DRILL-01',className:'RECONSTRUCTED',source:'민간 아동 대피 훈련 기록 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'인물이 없는 교실 장면이다. 특정 학교, 학생, 훈련 결과의 기록으로 취급하지 않는다.'
    }),
    'assets/resources/derived/blood-lake-autopsy-1986-concept-v1.png':Object.freeze({
      assetId:'VEA-BL-AUT-01',className:'RECONSTRUCTED',source:'피의 호수 부검 기록(Unknown_Record2_860205) 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'부검 기록에 적힌 절차와 비정상 조직 소견을 한 장면으로 다시 그렸다. 연구원의 생김새와 시설 배치는 재구성한 쪽이 정했다. 사체가 누구인지는 알 수 없다.'
    }),
    'assets/resources/derived/checkpoint-07-night-queue-concept-v1.png':Object.freeze({
      assetId:'VEA-DZ-CP07-02',className:'RECONSTRUCTED',source:'검문소 07 야간 통행 기록 확인 절차 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'통행 심사 절차를 가정해 그린 장면이다. 2029년 검문소 07 귀환자 상충 사건의 장면이 아니다. 줄 가운데 형체가 누구인지, 어떻게 분류되는지, 통과하는지는 그림 밖의 일이다.'
    }),
    'assets/resources/derived/sid-memory-check-booth-concept-v1.png':Object.freeze({
      assetId:'VEA-SID-MEM-01',className:'RECONSTRUCTED',source:'S.I.D 귀환자 분리 심사·가족 기억 대조문 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'신원·기억·생체 신호의 분리 심사를 재구성했다. 화면 속 자세와 실제 자세가 다른 것은 기계로 잰 값이 어긋나는 예다. 귀환자와 가족이 누구인지, 실제로 오간 질문과 답은 남기지 않았다.'
    }),
    'assets/resources/derived/nhc-close-quarters-stairwell-concept-v1.png':Object.freeze({
      assetId:'VEA-NHC-CQB-01',className:'RECONSTRUCTED',source:'N.H.C 현장 교범 접촉·교전 원칙 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'교범의 접촉·교전 원칙(쫓기보다 다가오는 방향 막기, 철수로 지키기)을 가까운 거리에서 맞서는 장면으로 옮겼다. 어느 작전의 교전인지, 대원이 누구인지, 괴이의 종류와 철수가 어떻게 끝났는지는 정하지 않았다.'
    }),
    'assets/resources/derived/black-forest-citadel-night-refuge-concept-v1.png':Object.freeze({
      assetId:'VEA-GBF-REFUGE-01',className:'RECONSTRUCTED',source:'성채 피난헌장·대흑림 성채 야간 피난 관습 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'야간 피난 관습이 2040년대 대흑림 성채에서 이어지는 모습을 가정해 그렸다. 헌장을 쓰던 때의 장면이 아니다. 어느 성채인지, 그 모습과 위치, 피난민이 누구인지는 정하지 않았다.'
    }),
    'assets/resources/derived/corrupted-isolation-observation-concept-v1.png':Object.freeze({
      assetId:'VEA-COR-ISO-01',className:'RECONSTRUCTED',source:'세계 기본 규칙의 타락자 정의 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'타락자 분류를 격리해 지켜보는 장면으로 옮겼다. 격리된 사람이 누구인지, 몸이 바뀐 원인과 진행, 실제 관찰 기록은 확정하지 않는다. 괴이와 같은 범주로 다루지 않는다.'
    }),
    'assets/resources/derived/amarion-1975-test-hall-concept-v1.png':Object.freeze({
      assetId:'VEA-AMR-1975-01',className:'RECONSTRUCTED',source:'아마리온 설립 기록(1975-09-12-amarion) 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'1975년 등록 서류에 적힌 연구 목적을 바탕으로 가정해 그린 시험동이다. 장치의 원리와 실험 인원, 새 공간을 여는 데 성공했는지는 기록에 없다.'
    }),
    'assets/resources/derived/ubermensch-1999-shared-cell-concept-v1.png':Object.freeze({
      assetId:'VEA-UBM-1999-01',className:'RECONSTRUCTED',source:'위버멘시 프로젝트 기록(1999-07-12-ubermensch) 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'그림자 형체와 사람을 같은 격리실에 넣은 기록을 옮겼다. 대상자가 누구인지, 전체 대상자와 사망자 수, 실험 결과는 기록에 남지 않았다.'
    }),
    'assets/resources/derived/deadzone-2008-broken-line-concept-v1.png':Object.freeze({
      assetId:'VEA-DZ-2008-01',className:'RECONSTRUCTED',source:'대륙 무응답 선언 기록(2008-09-06-dead-zone-designation) 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'끊긴 경계선과 내륙으로 가는 순례자를 가정해 그렸다. 검문소 위치와 마지막 순찰이 있었는지, 순례자가 누구이고 살아 돌아왔는지는 알 수 없다.'
    }),
    'assets/resources/derived/uac-coordination-office-concept-v1.png':Object.freeze({
      assetId:'VEA-UAC-OPS-01',className:'RECONSTRUCTED',source:'U.A.C 격리 명령·출입 인증 조정 업무 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'관제 행정실에서 서류를 넘기는 일과 감시 화면으로 조정 업무를 옮겼다. 어떤 명령이 승인됐는지, 직원이 누구인지, 협력 기관을 직접 지휘할 권한이 있는지는 그림으로 판단하지 않는다.'
    }),
    'assets/resources/derived/fhc-split-command-lab-concept-v1.png':Object.freeze({
      assetId:'VEA-FHC-SPLIT-01',className:'RECONSTRUCTED',source:'F.H.C 중앙 지휘 상실·시설별 통제권 상충 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'연구원과 TAD 무장 인원이 맞선 모습으로 상충 명령을 가정해 그렸다. 사건이 실제로 있었는지, 명령이 정당했는지, 시설을 장악한 쪽과 충돌 결과는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/ushinoda-basement-rite-concept-v1.png':Object.freeze({
      assetId:'VEA-USH-RITE-01',className:'RECONSTRUCTED',source:'우시노다교 기관 침투·의식 활동 기반 분석 재구성',date:'2026-09-24',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'사무 건물 지하의 의식으로 몰래 하는 활동을 가정해 그렸다. 참가자가 누구이고 어느 파벌인지, 어느 기관이 함께 꾸몄는지, 의식이 어떻게 끝났는지는 알 수 없다.'
    }),
    'assets/resources/derived/corruption-cult-drain-room-concept-v1.png':Object.freeze({
      assetId:'VEA-CRC-RITE-01',className:'RECONSTRUCTED',source:'타락교 신체 타락 의식·생체 구조 재작성 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'타락교의 신체 타락 의식과 몸의 구조를 다시 짜는 일을 닫힌 설비실의 장면으로 가정해 그렸다. 대상자가 누구이고 살았는지, 실제 시술이 어떤 모양인지, 누가 지휘했고 의식이 성공했는지는 기록에 없다.'
    }),
    'assets/resources/derived/blood-cult-reservoir-concept-v1.png':Object.freeze({
      assetId:'VEA-BLC-RES-01',className:'RECONSTRUCTED',source:'혈교 혈액 의식 좌표·저장소 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'혈교가 피를 모아 두는 곳과 물길을 의식의 좌표로 삼는다는 기록을 지하 저장소로 옮겼다. 피가 어디서 왔는지, 통로가 열렸고 어디로 이어지는지, 다른 혈교 계통과 지휘를 함께 하는지는 아직 모른다.'
    }),
    'assets/resources/derived/shadow-cult-mismatched-reflection-concept-v1.png':Object.freeze({
      assetId:'VEA-SHC-REF-01',className:'RECONSTRUCTED',source:'그림자교 반사면·인식 불일치 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'그림자교 기록에 되풀이되는, 반사면과 인식이 어긋나는 일을 복도의 한순간으로 가정해 그렸다. 사람과 반사 형체가 누구인지, 엔릴바니의 생김새와 개입, 빙의가 이루어졌는지는 가릴 수 없다.'
    }),
    'assets/resources/derived/southern-blood-coastal-command-concept-v1.png':Object.freeze({
      assetId:'VEA-SBC-CMD-01',className:'RECONSTRUCTED',source:'남방 혈맹 해안 전시 지휘망 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'남방 혈맹의 해안 교단과 무장세력이 함께 쓰는 전쟁 때의 지휘·보급 공간을 가정해 그렸다. 지휘관이 누구인지, 실제 명령 내용, 혈교와 바로 이어졌는지, 작전 결과는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/deadzone-blood-pilgrim-aid-concept-v1.png':Object.freeze({
      assetId:'VEA-DZB-AID-01',className:'RECONSTRUCTED',source:'데드존 혈교 순례자 구호 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'데드존 혈교 거점에서 되풀이해 보고된 순례자 응급처치와 임시로 묵을 곳을 내주는 일을 옮겼다. 구조 활동의 목적과 거점마다의 규칙, 치료 결과는 알 수 없다. 데드존 전체가 안전하다는 뜻도 아니다.'
    }),
    'assets/resources/derived/son-hidden-depot-concept-v1.png':Object.freeze({
      assetId:'VEA-SON-DEP-01',className:'RECONSTRUCTED',source:'S.O.N 분산 지원망·은닉 거점 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'S.O.N의 흩어진 지원망이 오염 대응 장비를 숨기고 다시 옮겨 두는 활동을 가정해 그렸다. 인원이 누구이고 어느 나라 소속인지, 실제 지휘 관계, 장비가 어디서 왔는지, 작전 성과는 기록에 없다.'
    }),
    'assets/resources/derived/haimun-night-transfer-concept-v1.png':Object.freeze({
      assetId:'VEA-POH-TRN-01',className:'RECONSTRUCTED',source:'P.O.H 위장 진료소·운송망 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'P.O.H가 위장 진료소와 운송망으로 기록 밖에서 사람을 옮기는 일을 밤에 짐을 내리는 장면으로 가정해 그렸다. 옮겨지는 사람이 누구이고 몇 명인지, 최종 목적지, 거래가 실제로 이루어졌는지는 알 수 없다.'
    }),
    'assets/resources/derived/arf-sealed-recovery-hoist-concept-v1.png':Object.freeze({
      assetId:'VEA-ARF-HST-01',className:'RECONSTRUCTED',source:'A.R.F 밀봉·분리 회수 절차 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'A.R.F의 밀봉·분리 회수 절차를 오염 구역에서 끌어내는 작업으로 옮겼다. 운반함에 든 것과 실제 사체 수, 반출·폐기 판정, 오염을 없앴는지는 그림이 말하지 않는다.'
    }),
    'assets/resources/derived/amarion-abandoned-facility-concept-v1.png':Object.freeze({
      assetId:'VEA-AMR-SITE-01',className:'RECONSTRUCTED',source:'아마리온 활동 중단·승계 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'아마리온이 활동을 멈추고 승계가 기록된 뒤 수십 년이 지난 버려진 시설을 가정해 그렸다. 시설의 실제 위치와 상태, 장비가 어디로 갔는지, 왜곡 시스템과 이상한 일 사이의 인과는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/angel-descent-red-sky-concept-v1.png':Object.freeze({
      assetId:'VEA-ANG-DSC-01',className:'RECONSTRUCTED',source:'천사 강림과 「본 자의 서」(deep-angel-descent) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'「본 자의 서」가 전하는 천사 강림과, 얼굴을 든 한 사람을 땅에서 바라본 전승 장면이다. 강림이 실제로 일어난 때와 장소, 규모는 알 수 없다. 살아남은 사람이 누구이고 지금도 있는지, IMAGE-241HS 증언과 따로 나온 이야기인지도 밝혀지지 않았다.'
    }),
    'assets/resources/derived/tachibana-isamu-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-TCH-01',className:'RECONSTRUCTED',source:'인물 기록(tachibana-isamu)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 그림자가 어떻게 나타났는지, 잃은 기억이 무엇인지는 기록에 없다.'
    }),
    'assets/resources/derived/kagami-itsuki-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KGM-01',className:'RECONSTRUCTED',source:'인물 기록(kagami-itsuki)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 본명과 감사를 맡은 기관, 활동한 해는 알려지지 않았다.'
    }),
    'assets/resources/derived/enrilbani-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-ENR-01',className:'RECONSTRUCTED',source:'인물 기록(enrilbani)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 흰 얼굴면 너머의 실제 얼굴과 몸, 로드좌와의 관계는 아무도 확인하지 못했다.'
    }),
    'assets/resources/derived/epoptes-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-EPO-01',className:'RECONSTRUCTED',source:'인물 기록(epoptes)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'「본 자의 서」 제1장의 묘사에 맞춘 인물 재구성 스케치다. 강림이 일어난 때와 장소, 지금도 살아 있는지는 알 수 없다.'
    }),
    'assets/resources/derived/kieran-hayward-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KRN-01',className:'RECONSTRUCTED',source:'인물 기록(kieran-hayward)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 교단 안의 정확한 직위와 거점, 의식의 목적은 알 수 없다.'
    }),
    'assets/resources/derived/yanan-kes-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-YNK-01',className:'RECONSTRUCTED',source:'인물 기록(yanan-kes)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 천로교의 교리와 규모, 순회 경로는 기록에 없다.'
    }),
    'assets/resources/derived/kenevin-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KNV-01',className:'RECONSTRUCTED',source:'인물 기록(kenevin)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 기사가 어떻게 이질적 존재로 바뀌었는지, 지금 어디 있는지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/sakuma-yuta-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-SKM-01',className:'RECONSTRUCTED',source:'인물 기록(sakuma-yuta)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 1989년 기록 표지의 인상을 따른다. 지금의 거점과 하이문 안에서 어디까지 지휘하는지는 알 수 없다.'
    }),
    'assets/resources/derived/mason-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-MSN-01',className:'RECONSTRUCTED',source:'인물 기록(mason)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 투시가 어떻게 작동하는지, 대가가 어디까지인지는 기록에 없다.'
    }),
    'assets/resources/derived/alma-koenig-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-VLN-01',className:'RECONSTRUCTED',source:'인물 기록(alma-koenig) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어, 기록된 나이·직책·습관(회의 전 녹음기 전원 분리)으로 외형을 짜 맞춘 인물 재구성이다. 실제 회의 시각과 참석자, 피난소 전환을 마쳤는지는 남지 않았다.'
    }),
    'assets/resources/derived/frux-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-FRX-01',className:'RECONSTRUCTED',source:'인물 기록(frux) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어, 기록된 나이·직책·습관(다 쓴 부적을 꿰매 보관)으로 외형을 짜 맞춘 인물 재구성이다. 지금의 신원과 아직 그 자리에 있는지, 부적을 쓴 사람이 누구인지는 알 수 없다.'
    }),
    'assets/resources/derived/apostle-luke-eugene-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-LCN-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-luke-eugene) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어, 기록된 나이·출신·권능으로 외형을 짜 맞춘 인물 재구성이다. 제6안의 모양과 흔적을 남긴 행위, 알룰림과의 관계는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/apostle-uro-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-URO-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-uro) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어, 기록된 나이·출신·습관(남의 기계를 오래 관찰)으로 외형을 짜 맞춘 인물 재구성이다. 지도의 실제 위치와 계보 문양, 시에나 칸과의 관계는 기록에 없다.'
    }),
    'assets/resources/derived/apostle-camille-potier-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-CMP-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-camille-potier)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 능력과 대가, 활동한 시기는 알려지지 않았다.'
    }),
    'assets/resources/derived/apostle-viljar-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-VLJ-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-viljar)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 날개가 무엇인지, 어떤 능력인지, 언제 활동했는지는 기록에 없다.'
    }),
    'assets/resources/derived/apostle-levente-hambas-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-LVH-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-levente-hambas)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 눈과 손이 어떻게 변했는지, 언제 활동했는지는 알 수 없다.'
    }),
    'assets/resources/derived/apostle-robin-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-RBN-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-robin)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 가시가 무엇인지, 어떤 능력인지, 언제 활동했는지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/apostle-kendo-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KND-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-kendo)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 후드 속 얼굴과 능력, 활동한 시기는 아무도 확인하지 못했다.'
    }),
    'assets/resources/derived/apostle-lisbeth-van-doorn-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-LSB-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-lisbeth-van-doorn)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 팔을 덮은 가시와 창이 무엇인지, 언제 활동했는지는 기록에 없다.'
    }),
    'assets/resources/derived/apostle-meguro-soichiro-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-MGR-01',className:'RECONSTRUCTED',source:'인물 기록(apostle-meguro-soichiro)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 여러 눈이 무엇을 보는지, 어떤 능력인지, 언제 활동했는지는 알 수 없다.'
    }),
    'assets/resources/derived/tonari-nakamura-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-TNR-01',className:'RECONSTRUCTED',source:'인물 기록(tonari-nakamura)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 대가가 무엇인지, 타락자인지 능력자인지는 아직 가리지 못했다.'
    }),
    'assets/resources/derived/hayami-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-HYM-01',className:'RECONSTRUCTED',source:'인물 기록(hayami)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 피가 왜 묻었는지, 왜 부대를 옮겼는지는 기록에 없다.'
    }),
    'assets/resources/derived/shinohara-chiharu-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-SNH-01',className:'RECONSTRUCTED',source:'인물 기록(shinohara-chiharu)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 피가 왜 묻었는지, 교전 기록이 있는지는 알 수 없다.'
    }),
    'assets/resources/derived/mizuno-shun-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-MZN-01',className:'RECONSTRUCTED',source:'인물 기록(mizuno-shun)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 그림 속 장소와 시각, 리버스가 일어난 뒤 살았는지는 기록에 없다.'
    }),
    'assets/resources/derived/ogawa-nao-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-OGW-01',className:'RECONSTRUCTED',source:'인물 기록(ogawa-nao)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 그림 속 장소와 시각, 리버스가 일어난 뒤 살았는지는 기록에 없다.'
    }),
    'assets/resources/derived/kamishiro-shuichi-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KMS-01',className:'RECONSTRUCTED',source:'인물 기록(kamishiro-shuichi)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 다시 세우려는 교단의 이름과 소환 사건은 밝혀지지 않았다.'
    }),
    'assets/resources/derived/kenevin-hiraeth-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KNV-02',className:'RECONSTRUCTED',source:'인물 기록(kenevin)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화(교단 명단의 히라에스)의 외형을 따른 지금 모습의 인물 재구성이다. 언제 어떻게 제3사도가 됐는지, 지금 어디 있는지는 알 수 없다.'
    }),
    'assets/resources/derived/alma-millen-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-MLN-01',className:'RECONSTRUCTED',source:'인물 기록(alma-millen) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 무형 이계를 어떻게 지나는지, 알마 가문과 어떤 사이인지는 기록에 없다.'
    }),
    'assets/resources/derived/yohan-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-YHN-01',className:'RECONSTRUCTED',source:'인물 기록(yohan) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 명령서의 내용과 승인한 사람, 전격의 생기가 어떻게 드러나는지는 알 수 없다.'
    }),
    'assets/resources/derived/baranto-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-BRT-01',className:'RECONSTRUCTED',source:'인물 기록(baranto) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 기록된 나이보다 늙어 보인다. 무슨 통화였는지, 철수를 어떻게 결정했는지는 남지 않았다.'
    }),
    'assets/resources/derived/pierce-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-ASF-01',className:'RECONSTRUCTED',source:'인물 기록(pierce) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 겉모습이 기록된 나이(52세)보다 훨씬 젊다. 젊음을 지키는 힘이 무엇인지, 무엇으로 값을 치르는지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/ezekiel-kalp-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KRP-01',className:'RECONSTRUCTED',source:'인물 기록(ezekiel-kalp) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 겉모습이 기록된 나이(49세)보다 훨씬 젊다. 젊음을 지키는 힘이 무엇이고 무엇으로 값을 치르는지, 다른 능력이 있는지는 알 수 없다.'
    }),
    'assets/resources/derived/alma-kara-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-KRA-01',className:'RECONSTRUCTED',source:'인물 기록(alma-kara) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 서명하는 문서의 내용과 가문 안에서의 지위는 기록에 없다.'
    }),
    'assets/resources/derived/curse-technology-concept-v1.png':Object.freeze({
      assetId:'VEA-UBM-CT-01',className:'RECONSTRUCTED',source:'사용자 설정글(커스 테크놀로지) 기반 장면 재구성',date:'2026-11-21',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'커스 테크놀로지 이식 장치와 몸이 바뀌는 반응을 한 장면으로 옮긴 분석 재구성이다. 인물이 누구인지, 시설이 어디인지, 실제 시술 기록은 확인되지 않았다.'
    }),
    'assets/resources/derived/egorin-kit-concept-v1.png':Object.freeze({
      assetId:'VEA-UBM-EG-01',className:'RECONSTRUCTED',source:'사용자 설정글(F.H.C EGORIN) 기반 장비 재구성',date:'2026-11-21',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'EGORIN 투여 키트를 재구성한 그림이다. 실제 포장과 용량, 만든 시설은 알 수 없다.'
    }),
    'assets/resources/derived/alma-damian-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-DMN-01',className:'RECONSTRUCTED',source:'인물 기록(alma-damian) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 장부의 내용과 실제 감사 사건은 기록에 없다.'
    }),
    'assets/resources/derived/alma-bennett-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-BNT-01',className:'RECONSTRUCTED',source:'인물 기록(alma-bennett) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 환자가 누구인지, 이곳에서 실제로 치료가 있었는지는 알 수 없다.'
    }),
    'assets/resources/derived/alma-griffon-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-GRF-01',className:'RECONSTRUCTED',source:'인물 기록(alma-griffon) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 격리문이 열렸는지 닫혔는지, 수동 해제장치가 어디 있는지는 그림이 말하지 않는다.'
    }),
    'assets/resources/derived/alma-wade-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-WDE-01',className:'RECONSTRUCTED',source:'인물 기록(alma-wade) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 검체에 무엇이 들었는지, 원본 검체가 어디 있는지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/jake-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-JKE-01',className:'RECONSTRUCTED',source:'인물 기록(jake) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 2005년 호송대 매복 뒤 살았는지는 기록에 없다.'
    }),
    'assets/resources/derived/natalia-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-NTL-01',className:'RECONSTRUCTED',source:'인물 기록(natalia) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 어떤 회의였는지, 정보원이 누구인지는 알 수 없다.'
    }),
    'assets/resources/derived/reiki-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-REI-01',className:'RECONSTRUCTED',source:'인물 기록(reiki) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 돌아온 몸이 무엇인지, 사망 처리 뒤에도 살아 있는지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/mizumi-yanami-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-MZH-01',className:'RECONSTRUCTED',source:'인물 기록(mizumi-yanami) 기반 인물 재구성 — 인상착의 기록 없음',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'생김새와 옷차림 기록이 없어 외형을 새로 정한 인물 재구성이다. 겉모습이 기록된 나이(44세)보다 훨씬 젊다. 젊음을 지키는 힘이 무엇이고 무엇으로 값을 치르는지, 피의 강 결계가 어디까지 닿는지는 기록에 없다.'
    }),
    'assets/resources/derived/outer-god-war-wall-host-concept-v1.png':Object.freeze({
      assetId:'VEA-OGW-WALL-01',className:'RECONSTRUCTED',source:'외신 강림과 성벽의 저항(deep-outer-god-war)·커네빈 인물 기록 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'교단 쪽 구술과 커네빈 전승에 남은 성벽의 저항을 옮긴 전승 장면이다. 전쟁이 언제 어디서 얼마나 크게 벌어졌는지, 어떻게 흘러갔는지, 우시노다가 어떤 모습이었는지는 전승에 남지 않았다.'
    }),
    'assets/resources/derived/sakuma-tape-institution-entry-concept-v1.png':Object.freeze({
      assetId:'VEA-SKM-ENTRY-01',className:'RECONSTRUCTED',source:'사쿠마의 테이프(Sakuma_Tape_991028) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'1989년 도쿄의 교육기관으로 들어가는 조사관의 뒷모습. 건물의 실제 외관과 조사관의 얼굴, 마지막 이동 경로, 실종된 뒤 살아 있는지는 기록에 없다.'
    }),
    'assets/resources/derived/amarion-training-screening-concept-v1.png':Object.freeze({
      assetId:'VEA-AMR-FILM-01',className:'RECONSTRUCTED',source:'아마리온 회수 영상 기록(Unknown_Record1_860204) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'1970년대 회사 안 상영실에서 교육 영상을 보는 직원들. 회수 영상의 프레임이 아니다. 상영한 때와 장소, 참석 인원, 장치가 제대로 작동했는지는 남지 않았다.'
    }),
    'assets/resources/derived/redwolf-waiting-room-concept-v1.png':Object.freeze({
      assetId:'VEA-RWF-ROOM-01',className:'RECONSTRUCTED',source:'레드울프 이탈 기록(Unknown_Record3_920711) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'2005년 9월 1일 이탈 바로 전, 임시 대기실의 두 사람. 실제 CCTV 원본이 아니다. 얼굴과 두 사람이 선 자리, 대기실 구조와 도시 위치는 재구성한 쪽이 맞춰 넣었다.'
    }),
    'assets/resources/derived/son-quarantine-shelf-concept-v1.png':Object.freeze({
      assetId:'VEA-SON-QRT-01',className:'RECONSTRUCTED',source:'S.O.N 비인가 장비 유통 기록(Unknown_Record4_930314) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'회수품을 오염 매개체로 보고 먼저 격리한다는 경고를 그린 보관 장면. 봉투 속 물건의 제품명과 효능, 거둬 온 수량, S.O.N이 만들고 퍼뜨렸는지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/returner-note-locker-concept-v1.png':Object.freeze({
      assetId:'VEA-RTN-NOTE-01',className:'RECONSTRUCTED',source:'보관함에 남긴 쪽지(Returner_Note_West) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'서부 귀환 회랑 검문소의 열린 보관함과 접힌 개인 문서. 보관함의 실제 모양과 문서가 목록에서 빠진 경위는 알 수 없다. 맡긴 사람과 받을 사람이 누구이고 그 뒤 어디로 갔는지도 기록에 없다.'
    }),
    'assets/resources/derived/pilgrim-rule-05-forest-path-concept-v1.png':Object.freeze({
      assetId:'VEA-PLG-R05-01',className:'RECONSTRUCTED',source:'순례자의 규칙 제1부(Pilgrim_Rules_GBF) 규칙 05 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'가진 것 하나를 남기고 소리가 없는 쪽으로 떠나라는 규칙 05의 장면. 무엇이 속삭였는지, 실제 순례 인원, 규칙이 통했는지와 살아 돌아왔는지는 알 수 없다.'
    }),
    'assets/resources/derived/alullim-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-ALL-01',className:'RECONSTRUCTED',source:'인물 기록(alullim)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 얼굴과 정체, 한 존재인지 되풀이되는 현상이나 이어받는 자리인지는 아무도 확인하지 못했다.'
    }),
    'assets/resources/derived/mikage-shiori-portrait-concept-v1.png':Object.freeze({
      assetId:'VEA-PER-MKS-01',className:'RECONSTRUCTED',source:'인물 기록(mikage-shiori)과 원작자 인물 설정화 기반 인물 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'원작자 인물 설정화의 외형을 따른 인물 재구성이다. 아버지의 이름과 죽은 경위, 저주의 내용은 기록에 없다.'
    }),
    'assets/resources/derived/pitalja-roe-concept-v2.png':Object.freeze({
      assetId:'VEA-PTJ-ROE-01',className:'RECONSTRUCTED',source:'N.H.C 교범 피탈자 교전 규칙(NHC_Manual_891219) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'피탈자 교전 규칙의 경고와 구속 단계를 한 장면으로 옮긴 분석 재구성이다. 특정 작전 기록이 아니다. 피탈자가 누구인지, 빙의가 풀렸는지는 그림이 말하지 않는다.'
    }),
    'assets/resources/derived/pitalja-blood-exit-concept-v2.png':Object.freeze({
      assetId:'VEA-PTJ-BLD-01',className:'RECONSTRUCTED',source:'세계 기본 규칙 리버스 지점의 피탈자(worldFramework.reverseSiteCivilians) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'피탈자의 몸이 죽은 뒤 괴이가 핏덩이로 빠져나오는 과정과, A.R.F의 배수구 차단 절차를 한 장면으로 옮긴 분석 재구성이다. 어느 현장인지, 피탈자가 누구인지, 핏덩이가 어디로 갔는지는 알 수 없다.'
    }),
    'assets/resources/derived/first-breach-sealed-gate-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-BREACH-01',className:'RECONSTRUCTED',source:'세계 기록(deep-first-breach) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'닫는 법을 잊었다는 전승을 지하문 앞의 반복된 봉인 시도로 옮겼다. 전승들이 같은 사건을 가리키는지, 문 너머에 무엇이 있었는지, 봉인이 통했는지는 아무도 모른다.'
    }),
    'assets/resources/derived/city-barrier-2003-checkpoint-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-BARRIER-01',className:'RECONSTRUCTED',source:'세계 기록(2003-02-05-city-barrier) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'2003년 도심 차단 장비와 초기 이상 탐지를 위한 검색 지점을 그렸다. 장비의 자세한 구조와 이 검색 지점의 실제 위치, 그 뒤 봉쇄가 어떻게 끝났는지는 그림 밖의 일이다.'
    }),
    'assets/resources/derived/ubermensch-raid-2006-extraction-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-RAID-01',className:'RECONSTRUCTED',source:'세계 기록(2006-08-20-ubermensch-raid) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'위버멘시 미국 지부에서 성인 방랑자들과 연구자료를 옮기는 대열 가운데 한 부분을 그렸다. 화면 속 인물이 누구인지, 구출된 열 명의 전체 모습, 그 뒤 어디로 갔는지는 확인되지 않았다.'
    }),
    'assets/resources/derived/continuity-withdrawal-2007-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-WITHDRAW-01',className:'RECONSTRUCTED',source:'세계 기록(2007-03-11-continuity-withdrawal) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'내륙의 지휘 기능을 비우고 대응 자산을 해안권으로 철수시키던 과정을 그렸다. 차량이 마지막에 닿은 곳과 이동 결과, 나라가 법적으로 해체됐는지는 이 장면으로 판단하지 않는다.'
    }),
    'assets/resources/derived/gbf-survey-2012-return-marker-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-SURVEY-01',className:'RECONSTRUCTED',source:'세계 기록(2012-11-19-great-black-forest-survey) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'출발 표식을 다시 마주친 공동 측량대가 돌아오는 한순간을 그렸다. 발자국이 실제로 지나간 길과 숲 안의 거리, 왜 출발점으로 되돌아오는지는 아직 모른다.'
    }),
    'assets/resources/derived/northern-front-2018-breach-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-NFRONT-01',className:'RECONSTRUCTED',source:'세계 기록(2018-09-12-northern-front) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'북부전선이 열리던 때 차단선이 뚫리는 것을 막는 한 장면을 그렸다. 짐승의 길의 전체 전력과 괴이의 정확한 생김새, 화면 밖 전투의 승패는 그림에 담지 않았다.'
    }),
    'assets/resources/derived/fhc-submassacres-2021-corridor-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-SUBMAS-01',className:'RECONSTRUCTED',source:'세계 기록(2021-05-04-fhc-submassacres) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'F.H.C 내부 시설끼리 서로 공격한 뒤 남았을 격리 복도를 하나의 가능성으로 그렸다. 처음 명령한 사람과 공격한 쪽, 피해자가 누구이고 오염됐는지, 전체 사망자 수는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/ushinoda-fabrication-2024-review-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-FABRIC-01',className:'RECONSTRUCTED',source:'세계 기록(2024-03-17-ushinoda-fabrication) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'서로 다른 사건을 합쳐 만든 영상에서 인물 윤곽과 배경을 맞춰 보는 감식 과정을 그렸다. 화면 속 인물이 누구인지, 실제 회수 프레임이 어떻게 생겼는지, 교단이 실제로 있는지는 이 그림으로 판단하지 않는다.'
    }),
    'assets/resources/derived/mass-summoning-2028-rehearsal-site-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-SUMMON-01',className:'RECONSTRUCTED',source:'세계 기록(2028-07-25-mass-summoning-rehearsal) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'도시권 집단소환 예행이 벌어진 장소 가운데 한 곳의 남은 흔적과, 다가오는 대응 차량을 그렸다. 남은 흔적의 실제 구조와 소환 규모, 다른 도시와 어떻게 이어지는지, 다음 목표는 알 수 없다.'
    }),
    'assets/resources/derived/inland-beacon-31-relay-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-BEACON-01',className:'RECONSTRUCTED',source:'세계 기록(2034-04-22-inland-beacon-31) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'폐쇄된 해안 중계기를 정비 시험하던 중 응답열을 듣는 운용자 한 명을 그렸다. 응답을 보낸 쪽과 그 위치, 구조 요청이 진짜인지는 알 수 없다. 구조 승인이 났는지도 기록에 없다.'
    }),
    'assets/resources/derived/plague-copies-margin-seals-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-PLAGUE-01',className:'RECONSTRUCTED',source:'세계 기록(deep-plague-copies) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'14세기 장부 여백에 남은 봉인 절차와 기억 대조문을 다시 베껴 쓰는 일을 촛불 아래의 작업으로 옮겼다. 베껴 쓴 사람이 누구인지, 장소, 기호의 정확한 모양은 확정하지 않는다. 대역병은 사본이 쓰인 시대 배경이며, 역병의 원인과 봉인 기록은 관계가 없다.'
    }),
    'assets/resources/derived/sealing-wars-lead-box-convoy-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-SEALWAR-01',className:'RECONSTRUCTED',source:'세계 기록(deep-sealing-wars) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'삼십년전쟁 때 보급망을 따라 옮겨진 봉인 상자를, 평범한 수레 행렬 안에서 경계하는 장면으로 옮겼다. 전쟁은 이동의 배경일 뿐이며 전쟁의 원인과 봉인 상자는 관계가 없다. 이동 경로와 전체 수량, 상자에 든 것, 넘겨주는 데 성공했는지는 기록에 없다.'
    }),
    'assets/resources/derived/industrial-occult-plate-lab-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-INDUST-01',className:'RECONSTRUCTED',source:'세계 기록(deep-industrial-occult) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'전신 장치와 사진 건판이 설명되지 않은 흔적을 함께 기록하기 시작한 산업 계측기의 장면이다. 전력이 현상을 만들었는지, 손상 속 존재가 누구인지는 알 수 없다. 실험실의 장소와 배치는 재구성한 쪽이 정했다.'
    }),
    'assets/resources/derived/cold-war-divided-labs-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-COLDWAR-01',className:'RECONSTRUCTED',source:'세계 기록(deep-cold-war-programs) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'같은 현상을 서로 다른 위협으로 분류한 세 연구 갈래를, 나뉜 작업 칸에 나란히 놓았다. 실제 기관, 연구원이 누구인지, 전체 인원은 확정하지 않는다. 냉전의 원인과 변칙 현상은 관계가 없다.'
    }),
    'assets/resources/derived/distortion-system-1975-field-trace-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-DISTORT-01',className:'RECONSTRUCTED',source:'세계 기록(1975-distortion-system) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'왜곡 시스템을 돌린 뒤 흩어져 들어온 이상 신고를, 연구 단지 밖의 불명확한 흔적 조사로 가정했다. 이 장소와 인원, 흔적은 가정이다. 실험과 교단 활동이 서로 원인이 되었는지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/fhc-founding-1982-loading-dock-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-FHC82-01',className:'RECONSTRUCTED',source:'세계 기록(1982-03-22-fhc) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'아마리온의 인력·자료·장비가 F.H.C의 바탕으로 이어진 과정을, 밤에 짐을 내리는 작업으로 옮겼다. 창설자와 작업자가 누구인지, 사옥과 운송 날짜, 전체 수량과 상자마다 든 것은 남은 자료로 가릴 수 없다.'
    }),
    'assets/resources/derived/uac-watch-1982-listening-room-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-UACW-01',className:'RECONSTRUCTED',source:'세계 기록(1982-uac-watch) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'비인가 감시망의 기록 기능을 1980년대의 작은 아날로그 감시실로 가정했다. 그런 방이 실제로 있었는지, 인물이 레스작인지는 알 수 없다. 감시망의 구성과 자금, 권한도 기록에 없다.'
    }),
    'assets/resources/derived/uac-founding-1993-assembly-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-UAC93-01',className:'RECONSTRUCTED',source:'세계 기록(1993-11-02-uac) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'비밀 감시망이 나라를 넘어선 독립 대응 기관으로 공개되며 바뀐 일을, 차분한 대표 회의로 옮겼다. 행사장과 참가국, 대표가 누구인지, 전체 인원과 표결 결과는 이 그림으로 판단하지 않는다.'
    }),
    'assets/resources/derived/son-formation-1993-backroom-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-SON93-01',className:'RECONSTRUCTED',source:'세계 기록(1993-syndicate) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'U.A.C에 반대하는 나라들의 인맥과 기업·연구 지원 경로가 모인 일을 익명의 연락 모임으로 옮겼다. 창설 회의나 지휘부가 하나로 있었는지는 밝혀지지 않았다. 참석자와 인원, 나라, 장소, 날짜도 마찬가지다.'
    }),
    'assets/resources/derived/classification-1997-sorting-room-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-CLASS-01',className:'RECONSTRUCTED',source:'세계 기록(1997-01-27-classification) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'리버스와 괴이의 대응 용어를 정리하며 사례 자료를 비교하는 분류실이다. 분류에 참여한 사람과 자료의 실제 내용, 회의가 열린 곳은 기록에 없다.'
    }),
    'assets/resources/derived/nhc-sid-independence-2001-two-convoys-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-INDEP-01',className:'RECONSTRUCTED',source:'세계 기록(2001-07-21-independence) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'같은 지원을 받으며 두 갈래로 넘어가는 기록으로 독립 지휘체계 개편을 표현했다. 실제로 넘긴 장소와 날짜, 차량과 인원의 수는 알 수 없다.'
    }),
    'assets/resources/derived/ground-forces-2002-handover-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-GROUND-01',className:'RECONSTRUCTED',source:'세계 기록(2002-02-20-ground-forces) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'협력 지상군에 현장 대응 장비와 절차를 넘겨주는 합동 훈련장이다. 참여 국가와 부대, 장비의 실제 기종은 그림이 말하지 않는다.'
    }),
    'assets/resources/derived/returner-compact-2010-tent-table-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-COMPACT-01',className:'RECONSTRUCTED',source:'세계 기록(2010-04-12-returner-compact) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'남아 있는 증언을 바탕으로 상상한 첫 귀환자 협정의 절차 협의다. 협의 장소와 참석자는 알 수 없고, 합의 문안의 원본도 확인되지 않았다.'
    }),
    'assets/resources/derived/castle-asylum-2014-seven-lights-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-ASYLUM-01',className:'RECONSTRUCTED',source:'세계 기록(2014-06-08-castle-asylum-right) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'일곱 성채로 전해지는 야간 피난 관습을, 숲속에 흩어진 불빛으로 표현한 먼 풍경이다. 성채의 실제 위치와 서로 간 거리, 불이 한꺼번에 켜졌는지는 전해지지 않는다.'
    }),
    'assets/resources/derived/atlantic-schism-2016-cut-line-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-SCHISM-01',className:'RECONSTRUCTED',source:'세계 기록(2016-02-21-blood-cult-atlantic-schism) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'데드존 지부의 순례자 보호 노선, 그리고 혈맹 지휘부와 갈라선 일을 끊긴 통신선으로 표현했다. 실제로 어떻게 갈라섰는지, 인물이 누구인지, 거점이 어디인지는 밝혀지지 않았다.'
    }),
    'assets/resources/derived/southern-allegiance-2027-vessel-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-OATH-01',className:'RECONSTRUCTED',source:'세계 기록(2027-11-02-southern-allegiance) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'감청으로 추정된 혈맹 임시 충성망을 서로 거리를 둔 대표자들의 모임으로 표현했다. 서약을 어떤 방식으로 했는지, 어느 분파가 왔는지, 어디서 모였는지는 감청만으로 가릴 수 없다.'
    }),
    'assets/resources/derived/branch-seal-2031-four-files-concept-v1.png':Object.freeze({
      assetId:'VEA-HIS-BRANCH-01',className:'RECONSTRUCTED',source:'세계 기록(2031-02-03-branch-seal) 기반 분석 재구성',date:'2026-09-25',integrity:'INTERPRETIVE RECONSTRUCTION',originalState:'missing',handling:'같은 인계 절차를 통과한 네 결과철을 어느 하나도 원본으로 고르지 않고 봉인하는 기록보관실이다. 네 결과철에 무엇이 들었는지, 어느 결말이 실제였는지는 지금도 정하지 않고 봉인해 두었다.'
    })
  });

  function fallback(path){
    if(path.includes('/archive-enex/')) return {className:'ORIGINAL',source:'Archive ENEX 원본 계열 가져오기',date:'UNKNOWN',integrity:'SOURCE COPY',originalState:'available',handling:'가져온 원본 파일을 수정하지 않고 공개 기록에서 참조한다.'};
    if(path.includes('/derived/')) return {className:'RECONSTRUCTED',source:'Project Curse 파생 자산',date:'UNKNOWN',integrity:'DERIVED COPY',originalState:'unknown',handling:'파생 경로의 자산이다. 개별 출처 대장이 추가되기 전까지 원본으로 취급하지 않는다.'};
    return {className:'UNVERIFIED',source:'기존 기록 자산 묶음',date:'UNKNOWN',integrity:'LEGACY COPY',originalState:'unknown',handling:'화면에 사용 중인 기존 이미지다. 원본 계보와 변환 이력을 추가로 대조해야 한다.'};
  }

  function resolve(src,context={}){
    const path=normalize(src);const entry=known[path]||fallback(path);const className=classes[entry.className]?entry.className:'UNVERIFIED';
    const sequence=String(Number(context.sequence||1)).padStart(2,'0');
    return Object.freeze({...entry,path,className,classInfo:classes[className],assetId:entry.assetId||`VEA-${String(context.recordId||'UNKNOWN').replace(/[^a-z0-9]+/gi,'-').toUpperCase()}-${sequence}`,recordId:context.recordId||'UNKNOWN',sequence:Number(context.sequence||1),caption:context.caption||'',alt:context.alt||'',comparison:entry.comparison?Object.freeze({...entry.comparison,path:normalize(entry.comparison.src),classInfo:classes[entry.comparison.className]||classes.UNVERIFIED}):null});
  }

  root.ProjectCurseVisualEvidence=Object.freeze({version:'1.1.0',classes,known,normalize,resolve});
})(window);
