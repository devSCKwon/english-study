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
