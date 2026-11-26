# 작업지시 및 결과보고 색인 (Work Log Index)

Engligh-study (English Play) 프로젝트의 작업 지시와 결과 보고 목록입니다. 이 파일에는 요약 표만 두고, 작업별 상세 내용은 [`worklog/`](worklog/) 폴더에 기록합니다.

## 기록 규칙

- 작업 하나당 파일 하나: `worklog/DIR-NNN-영문-요약.md` (양식: [`worklog/_TEMPLATE.md`](worklog/_TEMPLATE.md))
- 번호는 아래 표의 마지막 번호에 이어서 붙이고, 작업을 마치면 표에 한 행을 추가합니다. `/worklog` 또는 "작업 기록해줘"로 이 과정을 자동으로 처리합니다.
- git 저장소이면 `[DIR-NNN] 제목` 형식으로 커밋합니다. 작업별 커밋은 `git log --grep "DIR-NNN"`으로 찾습니다.

## 작업 이력

| 보고 일자 | 작업 번호 | 작업 지시 제목 | 담당자 | 상태 | 상세 | 산출물 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-11-26 | **DIR-001** | Google Sheets 기반 단어장 전환 및 프로젝트 구조 개편 | Antigravity | **완료** | [보기](worklog/DIR-001-google-sheets-wordbook-migration.md) | [gas/Code.gs](../gas/Code.gs), [MethodSheetWordbook.jsx](../src/components/MethodSheetWordbook.jsx) |
| 2026-11-26 | **DIR-002** | 학습 기록 영구 저장(`_history`) 및 날짜별 오답 재시험 | Antigravity | **완료** | [보기](worklog/DIR-002-history-sync-and-wrong-review.md) | [HistoryLog.jsx](../src/components/HistoryLog.jsx), [ScoreModal.jsx](../src/components/ScoreModal.jsx) |
| 2026-11-26 | **DIR-003** | 카피바라 캐릭터 꾸미기 및 학습 게임화(Gamification) | Antigravity | **완료** | [보기](worklog/DIR-003-capybara-gamification.md) | [GameContext.jsx](../src/context/GameContext.jsx), [CapybaraShop.jsx](../src/components/CapybaraShop.jsx) |
| 2026-11-26 | **DIR-004** | 카피바라 일러스트 고도화 및 점수·코인 가이드 탭 추가 | Antigravity | **완료** | [보기](worklog/DIR-004-capybara-illustration-and-guide.md) | [CapybaraAvatar.jsx](../src/components/CapybaraAvatar.jsx), [CapybaraShop.jsx](../src/components/CapybaraShop.jsx) |
| 2026-11-26 | **DIR-005** | 구글 시트 프로필 강제 새로고침(캐시 초기화) 버튼 추가 | Antigravity | **완료** | [보기](worklog/DIR-005-profile-force-refresh.md) | [GameContext.jsx](../src/context/GameContext.jsx), [Home.jsx](../src/components/Home.jsx) |
| 2026-11-26 | **DIR-006** | `_profile` 수동 초기화 함수(`resetProfileToInitial`) 추가 | Antigravity | **완료** | [보기](worklog/DIR-006-profile-reset-function.md) | [gas/Code.gs](../gas/Code.gs) |
| 2026-11-27 | **DIR-007** | 초등 저학년 눈높이 문구 순화, 기록 자동 저장·팁 및 README 최신화 | Antigravity | **완료** | [보기](worklog/DIR-007-kid-friendly-ui-and-auto-save.md) | [HistoryLog.jsx](../src/components/HistoryLog.jsx), [README.md](../README.md) |
