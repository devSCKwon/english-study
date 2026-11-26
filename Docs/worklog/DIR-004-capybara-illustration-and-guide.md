# [DIR-004] 카피바라 일러스트 고도화 및 점수·코인 가이드 탭 추가

- **일자**: 2026-11-26
- **상태**: 완료
- **담당**: Antigravity
- **관련 커밋**: `git log --grep "DIR-004"` (기존 커밋: `a713237`)

## 1. 요청

- **원문 요약**: 카피바라 SVG 일러스트 품질 개선 및 코인/점수/행복도 획득 기준을 확인할 수 있는 가이드 UI 추가.
- **목적**: 캐릭터 시각적 완성도를 높이고, 학습자가 보상 규칙을 쉽게 이해할 수 있도록 안내.

## 2. 수행 내역

- [`../../src/components/CapybaraAvatar.jsx`](../../src/components/CapybaraAvatar.jsx): 굵은 외곽선, 통통한 몸통·머리 실루엣, 반달 눈, 짧은 앞발, 유자 온천 앞물결 레이어 적용 및 4개 슬롯 아이템 착용 위치·비율 보정.
- [`../../src/components/CapybaraShop.jsx`](../../src/components/CapybaraShop.jsx), [`../../src/components/Home.jsx`](../../src/components/Home.jsx), [`../../src/App.jsx`](../../src/App.jsx): 샵 내 **점수·팁** 탭 및 홈 화면 **점수 기준 · 코인 팁** 바로가기 버튼 추가.

## 3. 결정 사항

- 별도 모달 대신 샵 화면의 탭(`guide`)으로 통합하고 홈에서 바로 진입할 수 있게 구성함.

## 4. 검증

- **방법**: 기존 `Docs/WORK_LOG.md` 이관 기록 기준.
- **결과**: 일러스트 보정 및 가이드 탭 연동 완료.

## 5. 후속 조치

- 없음
