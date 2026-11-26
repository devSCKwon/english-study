# CLAUDE.md

이 파일은 Claude Code (`claude.ai/code`)가 `d:\00_Source\devSCKwon\Engligh-study` 워크스페이스에서 작업할 때 참고하는 프로젝트 지침서입니다.

## 프로젝트 개요

기존 **English Play (영어로 놀자)** 프로젝트(원본: `D:\00_Source\devSCKwon\antigravity-skills\english-study`)를 `archive/` 폴더에 백업·보관한 뒤, 기능을 개선·고도화하기 위한 작업 공간입니다.

- **`archive/`**: 원본 프로젝트 백업본(`.git`, `node_modules`, `dist` 제외). **읽기 전용 기준**으로 유지하며, 개선 작업 시 원본 코드·데이터·문서를 참고하는 용도로 사용합니다.
- **기술 스택**: React 19, Vite 7, Tailwind CSS 4, Framer Motion, Lucide React, Playwright(E2E)

## 언어 및 공통 규칙

- 대화, 문서, 코드 주석, 작업 기록은 **모두 한국어**로 작성합니다(코드 식별자·명령어·파일 경로는 원문 유지).
- Python 스크립트나 도구를 사용할 경우, 기존 가상환경(`.venv`)이 있으면 재사용하고, 새로 생성할 때는 `uv`를 사용해 `.venv`로 만듭니다.
- 데이터 시각화 시 `seaborn` 스타일 설정을 사용하지 않으며, `matplotlib` 기반 시각화에는 `koreanize-matplotlib`로 한글 폰트를 설정합니다.

## 명령어 (프론트엔드 작업 시)

> Windows PowerShell 스크립트 실행 정책으로 `npm`이 차단될 경우 `npm.cmd` 또는 `cmd /c npm ...` 형태로 실행합니다.

```powershell
# 의존성 설치
npm install

# 개발 서버 실행 (기본 http://localhost:5173)
npm run dev

# 프로덕션 빌드 (dist/ 생성)
npm run build

# 린트 검사
npm run lint
```

## 작업 기록 규칙

- 코드·설정·문서 구조를 변경하는 작업이 끝나면 공용 `/worklog` 스킬 또는 `Docs/WORK_LOG.md` 양식에 맞춰 작업 내역을 기록합니다.
- 비밀 값(API 키, 토큰, 비밀번호 등)은 `.env`에만 두고, 코드·문서·커밋·채팅에 노출하지 않습니다.
