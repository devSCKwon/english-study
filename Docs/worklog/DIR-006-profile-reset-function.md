# [DIR-006] `_profile` 수동 초기화 함수(`resetProfileToInitial`) 추가

- **일자**: 2026-11-26
- **상태**: 완료
- **담당**: Antigravity
- **관련 커밋**: `git log --grep "DIR-006"` (기존 커밋: `9741b45`)

## 1. 요청

- **원문 요약**: Apps Script 편집기에서 `_profile` 시트의 카피바라 게임 데이터를 초기 상태로 되돌릴 수 있는 수동 초기화 함수 추가.
- **목적**: 테스트나 계정 초기화 시 시트 열 구조를 깨뜨리지 않고 안전하게 초기화하기 위함.

## 2. 수행 내역

- [`../../gas/Code.gs`](../../gas/Code.gs): `_profile` 시트의 3열(`key`, `profileJson`, `updatedAt`) 구조를 유지하면서 데이터를 초기 상태로 재설정하는 `resetProfileToInitial()` 함수 추가.

## 3. 결정 사항

- 웹앱 UI에 노출하지 않고 Apps Script 관리자 편집기 전용 함수로 두어 학습자의 오조작을 방지함.

## 4. 검증

- **방법**: 기존 `Docs/WORK_LOG.md` 이관 기록 기준.
- **결과**: 초기화 함수 추가 완료.

## 5. 후속 조치

- 없음
