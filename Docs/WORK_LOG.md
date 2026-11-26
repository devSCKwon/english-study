# 작업 기록 (WORK_LOG)

## 2026-11-26 — Google Sheets 기반 단어장 전환 및 프로젝트 구조 개편

### 변경 내역
1. **원본 아카이브 및 프로젝트 설정 구성**
   - `D:\00_Source\devSCKwon\antigravity-skills\english-study` 원본을 `archive/`에 백업 보관.
   - 루트 프로젝트 지침서(`CLAUDE.md`, `GEMINI.md`), `.gitignore`, `.env.example`, `README.md` 구성.
2. **Google Apps Script 백엔드 및 기존 11개 단어장 이관 데이터 생성**
   - `gas/Code.gs`: 시트 목록 조회(`action=list`), 단어 조회(`action=words`), 전체 조회(`action=all`), 관리자 PIN 기반 신규 시트 등록(`doPost`) 구현.
   - `scripts/generate_legacy_migration.mjs` 실행으로 기존 11개 단어장(`20260226` ~ `20261027`, 총 392개 항목) 일괄 이관용 `gas/legacy_data.gs` 및 `gas/legacy_datasets.json` 생성.
3. **프론트엔드 UI 개편 및 기능 개선**
   - `src/services/sheetApi.js`, `src/utils/wordParser.js`: 시트 API 연동, 시트 뜻 최우선 적용(`meaning || dictEntry.meaning`), `dictionary.js` 미등록 단어 탐지 및 스니펫 복사 기능 구현.
   - `src/components/MethodSheetWordbook.jsx`: 시트 단어장 목록 실시간 조회, 페이지 내 새 시트 등록(미리보기·수정·PIN 인증), 미등록 단어 알림 배너, 로컬 파일 임시 학습 탭 구현.
   - 불필요 페이지(`MethodGrade`, `MethodCategory`, `MethodImage`, `public/data/*.txt`) 제거 및 `Home.jsx` 메뉴 3종(구글 시트 단어장, 직접 입력하기, 오늘의 뽑기)으로 정리.
   - `MethodRandom.jsx`: `dictionary.js` 전체 단어 중 랜덤 10개 추출 방식으로 개선.
   - `App.jsx`: 학습 기록 `localStorage` 영구 저장 적용.
4. **로컬 딕셔너리 동기화 CLI 및 코드 품질 정리**
   - `scripts/sync_dict.mjs` (`npm run sync-dict`): 시트 전체 단어와 `src/data/dictionary.js` 대조 후 누락 단어 리포트 및 `scripts/missing_words.json` 스캐폴딩 생성.
   - `src/data/dictionary.js` 중복 키(416개 고유 키) 정리 및 `StudyArea.jsx`, `ScoreModal.jsx`, `eslint.config.js` 린트 오류 수정.
   - `.github/workflows/deploy.yml`: GitHub Pages 빌드 시 `VITE_GAS_WEBAPP_URL` 변수 전달 추가.

### 추가 개선 — 학습 기록 영구 저장(`_history`) 및 날짜별 오답 재시험
1. **Google Apps Script (`gas/Code.gs`)**:
   - `_history` 시트 자동 생성·조회(`?action=history`) 및 PIN 없는 기록 저장(`POST action='saveHistory'`) 추가.
2. **프론트엔드 동기화 및 오답 재시험 (`src/services/sheetApi.js`, `src/App.jsx`, `src/components/StudyArea.jsx`, `src/components/ScoreModal.jsx`, `src/components/HistoryLog.jsx`)**:
   - 테스트 완료 시 `localStorage` 자동 저장 및 결과 모달·기록 보기에서 **구글 시트 저장** 버튼 제공(중복 저장 방지).
   - 기록 보기 진입 시 `_history` 시트와 `localStorage` 기록 병합 및 **날짜별 필터**(기본값: 가장 최근 날짜) 적용.
   - 회차별 **틀린 문제 학습 / 바로 테스트** 및 체크박스 기반 **선택한 오답 모아서 바로 테스트(중복 제거)** 구현.

### 추가 개선 — 카피바라 캐릭터 꾸미기 및 학습 게임화(Gamification)
1. **보상·레벨·출석·퀘스트·업적 시스템 (`src/data/gameCatalog.js`, `src/context/GameContext.jsx`)**:
   - 등급별 차등 보상(Perfect 50코인/100XP, Excellent 35코인/70XP, Good Job 20코인/40XP, Keep Trying 10코인/20XP) + 오답 복습 만점 보너스(+25코인) + 레벨업 보너스(+20코인).
   - 하루 첫 접속 환영 모달(`DailyCheckInModal.jsx`) 및 연속 출석 스트릭 배율(3일 2배, 7일 3배).
   - 일일 퀘스트 3종, 업적 배지 6종, 정복한 단어 도감, 랜덤 럭키 박스 구현.
2. **커스텀 SVG 카피바라 & 샵 (`src/components/CapybaraAvatar.jsx`, `src/components/CapybaraShop.jsx`)**:
   - 머리·안경·소품/옷·배경 4개 슬롯 SVG 레이어드 캐릭터 및 클릭 말풍선/행복도 반응.
   - 초기 화면(`Home.jsx`), 상단 헤더(`Header.jsx`), 결과 모달(`ScoreModal.jsx`) 연동.
3. **Google Sheets `_profile` 동기화 (`gas/Code.gs`, `src/services/sheetApi.js`)**:
   - `localStorage` 즉시 반영과 함께 `_profile` 시트 조회/저장 연동.

### 추가 개선 — 카피바라 일러스트 고도화 및 점수·코인 가이드 탭 추가
1. **SVG 카피바라 디자인 개선 (`src/components/CapybaraAvatar.jsx`)**:
   - 굵은 외곽선, 통통한 몸통·머리 실루엣, 반달 눈, 짧은 앞발, 유자 온천 앞물결 레이어 적용 및 4개 슬롯 아이템 착용 위치·비율 보정.
2. **점수·코인 기준 및 획득 팁 UI (`src/components/CapybaraShop.jsx`, `src/components/Home.jsx`, `src/App.jsx`)**:
   - 샵 내 **「점수·팁」** 탭 및 홈 화면 **「점수 기준 · 코인 팁」** 바로가기 추가.

### 추가 개선 — 구글 시트 프로필 강제 새로고침(캐시 초기화) 버튼 추가
- `src/context/GameContext.jsx`, `src/services/sheetApi.js`: `refreshProfileFromSheet()` 구현 (로컬 캐시 `es_game_profile` 삭제 후 `_profile` 시트에서 강제 조회·반영, 캐시 버스터 `_t` 포함).
- `src/components/Home.jsx`, `src/components/CapybaraShop.jsx`: **「시트 새로고침」** 버튼 및 결과 알림 추가.

### 추가 개선 — `_profile` 수동 초기화 함수(`resetProfileToInitial`) 추가
- `gas/Code.gs`: 시트 열 구조는 3열(`key`, `profileJson`, `updatedAt`)로 유지하고, 필요 시 Apps Script 편집기에서 직접 실행해 프로필을 초기화할 수 있는 `resetProfileToInitial()` 함수 추가.
