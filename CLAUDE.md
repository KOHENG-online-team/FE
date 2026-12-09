## 프로젝트 상태

- 앱이 배포된 상태이고, 지금은 다음 버전을 개발 중
- **앱(Capacitor) 전용.** 웹은 개발 편의용으로만 사용하므로 웹 배포·SEO는 고려하지 않음

## 기술 스택

- React + TypeScript + Vite
- Tailwind CSS
- Capacitor (모바일 앱, 네이티브 설정은 FE-app 레포에서 진행)

## 규칙 문서 (작업 전 해당 문서를 따를 것)

| 문서 | 내용 |
| --- | --- |
| `docs/workflow-rules.md` | **작업 시작 전 반드시 확인.** 애매하면 사용자에게 묻기, 브랜치·PR·배포·리뷰 규칙 |
| `docs/folder-structure.md` | 폴더 구조, 파일 배치, 이름 규칙 |
| `docs/design-system.md` | 컴포넌트 재사용, 타이포 토큰, 색상 (Figma 기준) |
| `docs/routing.md` | createBrowserRouter, 경로 상수, 라우트 분리, 인증 가드, 실기기 체크리스트 |
| `docs/commit-convention.md` | 커밋 메시지 형식, 커밋 단위 |
| `docs/code-style.md` | 주석 등 코드 작성 규칙 |
| `docs/i18n.md` | 다국어(폰 언어 기준 ko/en/zh), 번역 키·날짜/숫자 포맷 규칙 |
| `docs/api/` | API 공통 규칙, TanStack Query 사용 규칙 (명세는 Swagger 확인). `common.md`, `auth-flow.md`, `enums.md`, `backend-requests.md`(백엔드 요청 목록) |

## 작업 방식

새로운 기능이나 구조를 만들 때는 코드를 바로 작성하지 말고, 어떤 기술/방식을 쓸 것이고 왜 그렇게 결정했는지 먼저 간단히 설명할 것. 사용자 확인 후 코드 작성 진행
오타 수정, 스타일 값 변경 등 사소한 수정은 위 절차 생략하고 바로 진행

## 개발 환경

- `.env.example`을 복사해 `.env`를 만들고 `VITE_API_BASE_URL`을 설정해야 앱이 실행됨 (없으면 시작 시 에러)
- `npm run dev`: 개발 서버
- `npm run build`: 타입 체크 + 빌드. 작업 마무리 전 통과 확인
- `npm run lint`: 린트

## 개발 주의사항

- Capacitor 플러그인(@capacitor/core, @capgo/capacitor-social-login 등) 추가 및 초기화 코드는 여기서 작성 가능. 초기화 코드는 `src/shared/lib/`에 모듈로 두고 `main.tsx`에서 앱 시작 시 한 번만 호출할 것
- 주석은 한글로, 설명이 필요한 부분에만 짧게 (`docs/code-style.md`)
