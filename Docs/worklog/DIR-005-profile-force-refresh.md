# [DIR-005] 구글 시트 프로필 강제 새로고침(캐시 초기화) 버튼 추가

- **일자**: 2026-11-26
- **상태**: 완료
- **담당**: Antigravity
- **관련 커밋**: `git log --grep "DIR-005"` (기존 커밋: `b89ba48`)

## 1. 요청

- **원문 요약**: 원격 `_profile` 데이터 변경 시 브라우저 로컬 캐시를 무시하고 즉시 최신 데이터를 불러올 수 있는 새로고침 버튼 추가.
- **목적**: 기기 간 동기화 또는 수동 프로필 초기화 직후 브라우저 캐시로 인해 이전 상태가 남는 문제 해결.

## 2. 수행 내역

- [`../../src/context/GameContext.jsx`](../../src/context/GameContext.jsx), [`../../src/services/sheetApi.js`](../../src/services/sheetApi.js): `refreshProfileFromSheet()` 구현 (`es_game_profile` 로컬 캐시 삭제 후 `_profile` 원격 조회·반영, 캐시 버스터 `_t` 파라미터 포함).
- [`../../src/components/Home.jsx`](../../src/components/Home.jsx), [`../../src/components/CapybaraShop.jsx`](../../src/components/CapybaraShop.jsx): 새로고침 버튼 및 결과 토스트/메시지 표시.

## 3. 결정 사항

- `fetchGameProfile` 호출 시 `_t=${Date.now()}` 쿼리 파라미터를 붙여 브라우저/프록시 GET 캐싱을 방지함.

## 4. 검증

- **방법**: 기존 `Docs/WORK_LOG.md` 이관 기록 기준.
- **결과**: 강제 새로고침 동작 구현 완료.

## 5. 후속 조치

- 없음
