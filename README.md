# study

## emr-simulator
간호학생용 EMR 차트 읽기 연습 시뮬레이터 (가상 환자 · 학습용, 전문가 검수 전)

- 실행: 폴더를 내려받아 `emr-simulator/index.html`을 브라우저로 엽니다.
- 주요 파일
  - `real.js`, `real2.js`, `real3.js`: 병원 EMR 사례
  - `emr.js`: EMR 화면 / `rules.js`: 병력별 확인 포인트
  - `gloss.js`: 용어사전 / `words.js`: 내 단어장 / `case.js`: 케이스 리포트 연습

## study-diary
간호학과 학습 다이어리 (달력 · 시간표 · 강의계획서 자동 정리 · 과제 · 교수님 연락처 · 교안 퀴즈 · 복습 · 실습 · 국시)

- 실행: claude.ai에 게시한 페이지에서는 자동 정리와 퀴즈가 동작하고, 기록은 본인만 볼 수 있게 저장됩니다.
- `study-diary/index.html`을 브라우저로 직접 열면 직접 입력 기능만 동작하고, 그 브라우저에만 저장됩니다.
- 주요 파일: `core.js`(저장·공통), `planner.js`(오늘·달력·시간표·과제·백업), `courses.js`(파일 읽기·강의계획서·과목·교수님), `study.js`(교안·퀴즈·복습), `nursing.js`(실습·국시)

## swwu-diary
수원여자대학교 간호학과 학습 다이어리 (설치형 웹앱)

- 파일: `index.html`, `manifest.json`, `sw.js`(오프라인 캐시), `icon.svg`, `icon-*.png`
- 기록은 사용하는 브라우저에 저장됩니다.
- 아래 설정에 본인의 Gemini API 키를 저장하면 PDF·사진 강의계획서를 바로 정리합니다. 키는 그 기기에만 저장됩니다.
- claude.ai 페이지로 게시하면 `cloud.js`가 켜져 강의계획서 AI 정리와 기기 간 저장 공유가 동작합니다.
- 홈 화면에 설치하려면 HTTPS 주소에 올려서 열어야 합니다.
