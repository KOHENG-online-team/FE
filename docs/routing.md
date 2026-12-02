# 라우팅

## 원칙

- **`createBrowserRouter` + `RouterProvider`** (react-router v7 데이터 라우터) 사용
  - 앱(Capacitor) 전용이므로 웹 배포·SEO는 고려하지 않는다
  - 현재 코드는 `<HashRouter>`이며, 전환은 라우팅 정리 PR에서 진행
- 경로는 **도메인별 최상위**로 둔다. 도메인은 `docs/folder-structure.md`의 features 도메인과 맞춘다
- 경로 문자열은 **상수 한 곳**에서만 정의한다
- 라우트 정의는 `src/app/router.tsx`로 분리한다
- 모든 화면은 **lazy import**로 불러온다
- 로그인/가입 단계에 따른 접근 제어는 **인증 가드**로 처리한다

## 경로 상수

- 경로 문자열은 routes 상수 파일 한 곳에 정의하고, `navigate()`·`<Navigate>`·`<Link>`에는 상수만 쓴다
- 파라미터가 있는 경로는 함수로 만든다 (예: `meetupDetail(id)`)
- 코드에 `"/community"` 같은 경로 문자열을 직접 쓰지 않는다

## 라우트 정의

- 라우트 목록은 `createBrowserRouter`에 넘기는 객체 배열로 `src/app/router.tsx`에 둔다
- `src/app/App.tsx`에는 Provider 조립(`src/app/providers`)과 `<RouterProvider>`만 남긴다. 인증 가드 레이아웃도 `src/app/`에 둔다
- 화면 컴포넌트는 `src/pages/`에서 lazy import 한다 (라우트 객체의 `lazy` 또는 `React.lazy`)
- 라우트 안에서만 쓰는 공통 처리(화면 추적, 뒤로가기 토스트 등)는 루트 레이아웃 라우트에 둔다

## 인증 가드

- 보호가 필요한 라우트는 가드 레이아웃 라우트(`<Outlet>`) 아래에 묶는다
- 비로그인 사용자는 로그인/온보딩으로 보낸다
- 로그인 사용자는 `nextStep`(`docs/api/auth-flow.md`)에 따라 가입 단계 화면으로 보낸다
- 화면 안에서 직접 리다이렉트 로직을 반복하지 않는다

## 목표 경로

| 도메인       | 현재 경로                  | 목표 경로               |
| ------------ | -------------------------- | ----------------------- |
| `onboarding` | `/onboarding/:step`        | `/onboarding/:step`     |
| `auth`       | `/verify`                  | `/auth/verify`          |
| `auth`       | `/verify-complete`         | `/auth/verify/complete` |
| `home`       | `/home`                    | `/home`                 |
| `meetup`     | `/home/meetup/:id`         | `/meetup/:id`           |
| `community`  | `/home/community`          | `/community`            |
| `community`  | `/home/community/write`    | `/community/write`      |
| `community`  | `/home/community/:id`      | `/community/:id`        |
| `mypage`     | `/mypage`                  | `/mypage`               |
| `mypage`     | `/mypage/country`          | `/mypage/country`       |

- 표에 없는 새 화면 경로나 도메인이 애매한 경로는 사용자에게 확인
- Figma GNB의 help 탭 경로는 화면이 정해지면 추가

## BrowserRouter 전환 시 필요한 변경 (라우팅 정리 PR)

| 위치 | 현재 | 변경 | 이유 |
| --- | --- | --- | --- |
| `vite.config.ts` | `base: './'` | `base: '/'` | 상대 경로면 `/community/1` 같은 하위 경로에서 JS·CSS·이미지 경로가 깨짐 |
| `src/app/App.tsx` | `<HashRouter>` + `<Routes>` | router 파일 + `<RouterProvider>` | 데이터 라우터 방식으로 전환 |
| `src/shared/lib/backButton.ts` | `window.location.hash`로 현재 경로 판단 | `window.location.pathname` (또는 라우터 location) | hash가 비어 항상 `/`로 판단됨 → 종료 토스트 오동작 |
| `src/shared/lib/analytics.ts` | `SCREEN_PATTERNS`가 현재 경로 기준 | 목표 경로로 갱신 | 화면 이름이 경로 패턴과 안 맞으면 원래 경로로 기록됨 |
| `navigate()` 호출부 | 경로 문자열 직접 사용 | 경로 상수 사용 | 경로 변경을 한 곳에서 관리 |
| Capacitor 설정 (konnect-capacitor 레포) | — | `server.url`(라이브 리로드) 사용 여부, 앱 시작 경로 확인 | 웹뷰가 하위 경로에서 `index.html`을 돌려주는지에 의존 |

- 개발 서버(Vite)는 하위 경로에서도 `index.html`을 돌려주므로 별도 설정 불필요

## Capacitor 실기기 확인 체크리스트

iOS·Android 실기기에서 각각 확인한다.

- [ ] 앱 첫 실행 시 로그인 상태에 맞는 화면(온보딩/홈)으로 진입
- [ ] 모든 목표 경로로 이동 가능, 화면이 비거나 깨지지 않음
- [ ] 하위 경로(`/community/:id` 등)에서 이미지·영상·폰트가 정상 로드
- [ ] 하위 경로에 있는 상태에서 백그라운드 → 복귀 시 같은 화면 유지
- [ ] 하위 경로에 있는 상태에서 앱 강제 종료 → 재실행 시 정상 진입 (흰 화면 없음)
- [ ] Android 하드웨어 뒤로가기: 이전 화면 이동, 루트 화면에서 종료 확인 토스트 동작
- [ ] iOS 스와이프 뒤로가기 동작
- [ ] 인증 가드: 비로그인/가입 단계별로 올바른 화면으로 리다이렉트
- [ ] 소셜 로그인(Google, Apple) 정상 동작 후 올바른 화면으로 이동
- [ ] 외부 링크(이용약관 등) 열기 후 앱 복귀 시 화면 유지
- [ ] API 요청 정상 (웹뷰 Origin이 바뀌지 않았는지, CORS 에러 없음)
- [ ] Firebase Analytics 화면 이름이 목표 경로 기준으로 기록됨
