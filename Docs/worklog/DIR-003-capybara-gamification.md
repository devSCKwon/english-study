# [DIR-003] 카피바라 캐릭터 꾸미기 및 학습 게임화(Gamification)

- **일자**: 2026-11-26
- **상태**: 완료
- **담당**: Antigravity
- **관련 커밋**: `git log --grep "DIR-003"` (기존 커밋: `2c2cf88`)

## 1. 요청

- **원문 요약**: 초등 저학년 학습 동기 부여를 위해 카피바라 캐릭터 꾸미기 샵, 레벨, 출석 체크, 퀘스트, 업적 시스템 추가.
- **목적**: 단어 테스트와 오답 복습에 재미 요소를 결합해 꾸준한 학습 유도.

## 2. 수행 내역

- [`../../src/data/gameCatalog.js`](../../src/data/gameCatalog.js), [`../../src/context/GameContext.jsx`](../../src/context/GameContext.jsx): 등급별 코인/XP 차등 보상, 오답 복습 만점 보너스(+25코인), 레벨업 보너스(+20코인), 연속 출석 스트릭 배율(3일 2배, 7일 3배), 일일 퀘스트 3종, 업적 배지 6종 구현.
- [`../../src/components/CapybaraAvatar.jsx`](../../src/components/CapybaraAvatar.jsx), [`../../src/components/CapybaraShop.jsx`](../../src/components/CapybaraShop.jsx), [`../../src/components/DailyCheckInModal.jsx`](../../src/components/DailyCheckInModal.jsx): 4개 슬롯 SVG 레이어드 카피바라 캐릭터, 꾸미기 샵, 럭키 박스, 정복한 단어 도감, 출석 모달 구현.
- [`../../src/components/Home.jsx`](../../src/components/Home.jsx), [`../../src/components/Header.jsx`](../../src/components/Header.jsx), [`../../src/components/ScoreModal.jsx`](../../src/components/ScoreModal.jsx): 카피바라 상태·보상 UI 연동.
- [`../../gas/Code.gs`](../../gas/Code.gs), [`../../src/services/sheetApi.js`](../../src/services/sheetApi.js): `_profile` 시트 조회/저장 연동.

## 3. 결정 사항

- `localStorage`에 즉시 반영하면서 동시에 `_profile` 시트로 비동기 동기화해 빠른 반응성과 기기 간 데이터 유지를 동시에 확보함.

## 4. 검증

- **방법**: 기존 `Docs/WORK_LOG.md` 이관 기록 기준.
- **결과**: 게임화 시스템 및 `_profile` 연동 구현 완료.

## 5. 후속 조치

- 없음
