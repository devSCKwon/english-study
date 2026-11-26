# English Play (영어로 놀자)

Google Sheets와 연동되는 초등/기초 영어 단어 학습 웹 애플리케이션입니다. (Vite + React 19 + Tailwind CSS 4 + GitHub Pages)

## 주요 기능

- **구글 시트 단어장**: 마스터 Google 스프레드시트의 개별 시트 탭을 실시간으로 불러와 학습합니다.
  - 시트의 `뜻` 열에 기록된 뜻이 있으면 최우선 메인 뜻으로 적용하고, 비어 있으면 [src/data/dictionary.js](src/data/dictionary.js)의 뜻을 사용합니다.
  - 페이지 내에서 관리자 PIN 인증을 거쳐 새 시트 단어장을 직접 등록할 수 있습니다.
  - 사전에 등록되지 않은 단어가 발견되면 `dictionary.js` 갱신 알림 및 코드 복사 기능을 제공합니다.
- **직접 입력하기**: 쉼표로 구분해 입력한 단어를 즉시 학습합니다.
- **오늘의 뽑기**: 사전 데이터에서 랜덤 10개 단어를 뽑아 학습합니다.
- **학습 기록**: 브라우저 `localStorage`에 학습 결과와 오답 복습 목록을 영구 저장합니다.

## 구글 스프레드시트 & Apps Script 설정

1. 마스터 Google 스프레드시트를 새로 만듭니다.
2. **[확장 프로그램] → [Apps Script]** 를 열고 아래 두 파일 내용을 붙여넣습니다.
   - [gas/Code.gs](gas/Code.gs)
   - [gas/legacy_data.gs](gas/legacy_data.gs) (기존 11개 단어장 일괄 이관용)
3. Apps Script **[프로젝트 설정] → [스크립트 속성]** 에 `ADMIN_PIN` (예: `1234`)을 추가합니다.
4. 상단 함수 선택에서 `importLegacyDatasets`를 선택해 1회 실행하면 기존 11개 단어장(`20260226` ~ `20261027`)이 개별 시트로 자동 생성됩니다.
5. **[배포] → [새 배포] → 유형: 웹 앱**, 액세스 권한을 **모든 사용자**로 배포한 뒤 발급된 URL을 `.env`에 설정합니다.

```env
VITE_GAS_WEBAPP_URL=https://script.google.com/macros/s/.../exec
```

## 개발 및 배포 명령어

```powershell
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 시트 미등록 단어 확인 및 dictionary.js 스캐폴딩
npm run sync-dict

# 프로덕션 빌드 및 린트
npm run lint
npm run build
```

GitHub Pages 배포 시 저장소 **Settings → Secrets and variables → Actions → Variables**에 `VITE_GAS_WEBAPP_URL`을 등록하면 `main` 브랜치 푸시 시 자동 빌드·배포됩니다.
