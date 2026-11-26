# [DIR-002] 학습 기록 영구 저장(`_history`) 및 날짜별 오답 재시험

- **일자**: 2026-11-26
- **상태**: 완료
- **담당**: Antigravity
- **관련 커밋**: `git log --grep "DIR-002"` (기존 커밋: `38ba2d4`)

## 1. 요청

- **원문 요약**: 테스트 학습 기록을 Google Sheets(`_history`)에 영구 저장하고, 날짜별 필터링과 오답 재시험 기능을 추가.
- **목적**: 다른 기기에서도 시험 기록과 틀린 단어를 확인하고 집중 복습할 수 있도록 개선.

## 2. 수행 내역

- [`../../gas/Code.gs`](../../gas/Code.gs): `_history` 시트 자동 생성·조회(`?action=history`) 및 PIN 없는 기록 저장(`POST action='saveHistory'`) 추가.
- [`../../src/services/sheetApi.js`](../../src/services/sheetApi.js), [`../../src/App.jsx`](../../src/App.jsx): `_history` 시트와 `localStorage` 기록 병합(`mergeHistoryRecords`) 및 원격 저장 연동.
- [`../../src/components/StudyArea.jsx`](../../src/components/StudyArea.jsx), [`../../src/components/ScoreModal.jsx`](../../src/components/ScoreModal.jsx): 테스트 완료 후 결과 모달에서 원격 저장 버튼 제공(중복 저장 방지).
- [`../../src/components/HistoryLog.jsx`](../../src/components/HistoryLog.jsx): 날짜별 필터(기본값: 가장 최근 날짜), 회차별 틀린 문제 학습/바로 테스트, 체크박스 기반 선택한 오답 모아 테스트(중복 제거) 구현.

## 3. 결정 사항

- 학생이 PIN 입력 없이 기록을 저장할 수 있도록 `saveHistory` 액션은 PIN 검증을 생략함.

## 4. 검증

- **방법**: 기존 `Docs/WORK_LOG.md` 이관 기록 기준.
- **결과**: 기록 저장·병합 및 날짜별 오답 재시험 기능 구현 완료.

## 5. 후속 조치

- 없음
