# [DIR-007] 초등 저학년 눈높이 문구 순화, 기록 자동 저장·팁 및 README 최신화

- **일자**: 2026-11-27
- **상태**: 완료
- **담당**: Antigravity
- **관련 커밋**: `git log --grep "DIR-007"`

## 1. 요청

- **원문 요약**: 페이지 전반에 노출된 '구글 시트 / 시트' 문구를 초등 저학년 학습자(나은이) 눈높이에 맞게 순화하고, 학습 기록 미저장 시 영향 안내 팁과 자동 저장을 적용하며, `README.md` 사용법 최신화 및 `/worklog` 템플릿 정비.
- **목적**: 어린 학습자가 내부 저장소(Google Sheets) 개념을 몰라도 자연스럽게 영단어 학습과 기록 보관을 이용할 수 있도록 UX 개선.

## 2. 수행 내역

- [`../../src/components/Home.jsx`](../../src/components/Home.jsx), [`../../src/components/CapybaraShop.jsx`](../../src/components/CapybaraShop.jsx), [`../../src/components/MethodSheetWordbook.jsx`](../../src/components/MethodSheetWordbook.jsx), [`../../src/context/GameContext.jsx`](../../src/context/GameContext.jsx), [`../../src/services/sheetApi.js`](../../src/services/sheetApi.js): '구글 시트 단어장' → '선생님/아빠 단어장', '시트 새로고침' → '데이터 새로고침', '새 시트 등록' → '새 단어장 (선생님/부모님용)' 등 사용자 노출 문구 전체 순화.
- [`../../src/App.jsx`](../../src/App.jsx), [`../../src/components/StudyArea.jsx`](../../src/components/StudyArea.jsx), [`../../src/components/ScoreModal.jsx`](../../src/components/ScoreModal.jsx): 테스트 종료 시 온라인 저장이 연결되어 있으면 학습 기록(`_history`)도 카피바라 점수처럼 자동 안전 저장되도록 개선하고, 실패 시에만 재시도 버튼 제공.
- [`../../src/components/HistoryLog.jsx`](../../src/components/HistoryLog.jsx): '시트 저장' 관련 라벨을 '안전 저장됨 / 다시 저장 / 기록 새로고침'으로 변경하고, 저장 이유(다른 기기에서 이어보기·오답 모아서 풀기)와 카피바라 점수 자동 저장 안내를 담은 팁 배너 추가.
- [`../../README.md`](../../README.md): 카피바라 게임화, 자동 저장·오답 복습, 학습자/관리자 사용 방법 등 최신 기능 반영.
- [`../WORK_LOG.md`](../WORK_LOG.md), [`_TEMPLATE.md`](_TEMPLATE.md), `DIR-001`~`DIR-006`: `/worklog` 색인+상세 파일 템플릿 구조 도입 및 기존 기록 이관.

## 3. 결정 사항

- `/grill-me` 인터뷰를 통해 (1) '선생님/아빠 단어장' 컨셉 채택, (2) 테스트 완료 시 학습 기록 자동 저장 + 실패 시 재시도 및 안내 팁 제공, (3) 관리자 기능은 유지하되 문구만 친근하게 순화하기로 결정.

## 4. 검증

- **방법**: `npm.cmd run lint`, `npm.cmd run build` 실행 및 `src/` 내 UI 문자열 검색(`구글 시트|스프레드|Google Sheet`).
- **결과**:
  - `npm.cmd run lint`: 0 errors (기존 `StudyArea.jsx` Hook 의존성 경고 2건 유지).
  - `npm.cmd run build`: 프로덕션 빌드 성공 (`dist/` 생성, 8.90s).
  - 문자열 검색: 사용자 노출 UI 문자열에 구글 시트 관련 문구 0건 확인(코드 주석만 잔존).

## 5. 후속 조치

- 변경된 파일들에 대해 git 커밋 진행 (`[DIR-007] ...`).
