# [DIR-001] Google Sheets 기반 단어장 전환 및 프로젝트 구조 개편

- **일자**: 2026-11-26
- **상태**: 완료
- **담당**: Antigravity
- **관련 커밋**: `git log --grep "DIR-001"` (기존 커밋: `8a0a2ca`, `89c5b7e`)

## 1. 요청

- **원문 요약**: 기존 로컬 텍스트 파일 기반 단어장을 Google Sheets + Apps Script 기반 단어장으로 전환하고 프로젝트 구조를 개편.
- **목적**: 기기 간 단어장 공유와 웹 화면 내 단어장 관리·추가 기능 제공.

## 2. 수행 내역

- `archive/`, `CLAUDE.md`, `GEMINI.md`, `README.md`: 원본 프로젝트 백업 보관 및 프로젝트 지침서·문서 구성.
- [`../../gas/Code.gs`](../../gas/Code.gs), [`../../gas/legacy_data.gs`](../../gas/legacy_data.gs): 시트 목록/단어 조회(`doGet`) 및 관리자 PIN 기반 신규 시트 등록(`doPost`) 구현, 기존 11개 단어장(392개 항목) 일괄 이관 데이터 생성.
- [`../../src/services/sheetApi.js`](../../src/services/sheetApi.js), [`../../src/utils/wordParser.js`](../../src/utils/wordParser.js): 시트 API 연동, 시트 뜻 최우선 적용(`meaning || dictEntry.meaning`), `dictionary.js` 미등록 단어 탐지 및 스니펫 복사 구현.
- [`../../src/components/MethodSheetWordbook.jsx`](../../src/components/MethodSheetWordbook.jsx), [`../../src/components/Home.jsx`](../../src/components/Home.jsx): 실시간 시트 목록 조회·새 시트 등록·로컬 파일 임시 학습 탭 구현 및 홈 메뉴 3종 정리.
- [`../../scripts/sync_dict.mjs`](../../scripts/sync_dict.mjs), [`../../.github/workflows/deploy.yml`](../../.github/workflows/deploy.yml): 미등록 단어 스캐폴딩 CLI(`npm run sync-dict`) 및 GitHub Pages 배포 환경변수 전달 구성.

## 3. 결정 사항

- 기존 `MethodGrade`, `MethodCategory`, `MethodImage`, `public/data/*.txt`를 제거하고, `Google Sheets` + `직접 입력` + `오늘의 뽑기` 3가지 학습 흐름으로 단순화함.

## 4. 검증

- **방법**: 기존 `Docs/WORK_LOG.md` 이관 기록 기준 (`npm run lint`, `npm run build`, 11개 단어장 이관 스크립트 실행).
- **결과**: 416개 고유 키 정리 및 프로덕션 빌드·배포 통과.

## 5. 후속 조치

- 없음
