# 라우팅

## 원칙

- **`createBrowserRouter` + `RouterProvider`** (react-router v7 데이터 라우터) 사용
  - 앱(Capacitor) 전용이므로 웹 배포·SEO는 고려하지 않는다
- 경로는 **도메인별 최상위**로 둔다. 도메인은 `docs/folder-structure.md`의 features 도메인과 맞춘다
- 경로 문자열은 **상수 한 곳**(`src/shared/lib/routes.ts`)에서만 정의한다
- 라우트 정의는 `src/app/router.tsx`에 둔다
- 모든 화면은 **lazy**로 불러온다
- 로그인 여부에 따른 접근 제어는 **인증 가드**로 처리한다

## 경로 상수 (`src/shared/lib/routes.ts`)

| 상수 | 용도 | 예 |
| --- | --- | --- |
| `ROUTE_PATHS` | 라우트 정의, `matchPath` 패턴 | `ROUTE_PATHS.meetupDetail` → `/meetup/:id` |
| `ROUTES` | `navigate()`·`<Navigate>`·`<Link>`에 넘기는 실제 경로 | `ROUTES.meetupDetail(id)` → `/meetup/123` |

- 파라미터가 있는 경로는 `ROUTES`에서 함수로 만든다
- 코드에 `"/community"` 같은 경로 문자열을 직접 쓰지 않는다
- 새 화면을 추가하면 두 상수에 모두 추가한다

## 라우트 정의

| 파일 | 역할 |
| --- | --- |
| `src/app/App.tsx` | Provider 조립 + `<RouterProvider>` |
| `src/app/router.tsx` | 라우트 목록 (`createBrowserRouter`) |
| `src/app/RootLayout.tsx` | 모든 화면 공통 처리: 화면 추적, 뒤로가기 토스트, `ToastProvider`, 화면 영역 |
| `src/app/RequireAuth.tsx` | 인증 가드 레이아웃 (로그인 필요 화면) |
| `src/app/RequireGuest.tsx` | 비로그인 가드 레이아웃 (온보딩) |
| `src/app/RootRedirect.tsx` | 루트(`/`)·없는 경로 진입 시 홈/온보딩으로 이동 |

- 화면은 라우트 객체의 `lazy`로 불러온다 (`router.tsx`의 `page()` 사용). 다음 화면을 다 불러온 뒤 전환돼 빈 화면이 깜빡이지 않는다
- 예외: `OnboardingRoute`는 첫 화면이고 배경 영상을 바로 불러와야 해서 lazy 없이 import 한다. 단계별 화면은 내부에서 `React.lazy`로 불러온다
- `ToastProvider`는 Toast가 화면 영역 기준으로 위치를 잡아서 `App`이 아닌 `RootLayout`에 둔다
- `router.tsx`에는 컴포넌트를 정의하지 않는다 (Fast Refresh lint 규칙). 레이아웃·리다이렉트 컴포넌트는 `src/app/`에 파일로 분리한다

## 인증 가드

- 보호가 필요한 라우트는 `RequireAuth` 레이아웃 라우트 아래에 묶는다 (온보딩 외 모든 화면)
- 가드는 **로그인 여부만** 검사한다. 비로그인 사용자는 온보딩(`/onboarding/1`)으로 보낸다
- 학교 인증 상태는 가드에서 검사하지 않는다. 미인증(미제출·반려) 사용자도 홈·모임·게시판 열람은 가능하다 (`docs/api/auth-flow.md` 기능 잠금 기준)
- 학교 인증 상태에 따른 화면 분기는 **로그인 직후에만** 한다 (`Onboarding8`의 `routeForVerificationStatus`)
  - 미제출·반려 → 학교 인증 화면, 승인 대기·승인 → 홈
  - `nextStep`을 쓰지 않는 이유: 앱에 프로필 입력 화면이 없어 `PROFILE` 단계에서 보낼 곳이 없음. 프로필 화면이 생기면 `nextStep` 기준으로 전환
- 앱 시작(루트)에서는 로그인 여부만 보고 홈/온보딩으로 보낸다. 인증 상태로 보내면 미인증 사용자가 앱을 켤 때마다 뒤로 갈 곳 없는 인증 화면에 갇힘
- 온보딩은 `RequireGuest` 아래에 둔다. 로그인한 사용자가 뒤로가기 등으로 온보딩에 들어오면 홈으로 보낸다
- 화면 안에서 직접 리다이렉트 로직을 반복하지 않는다

## 경로

| 도메인       | 경로                    | 상수               | 가드 |
| ------------ | ----------------------- | ------------------ | ---- |
| `onboarding` | `/onboarding/:step`     | `onboarding`       | 비로그인 |
| `auth`       | `/auth/verify`          | `verify`           | 로그인 |
| `auth`       | `/auth/verify/complete` | `verifyComplete`   | 로그인 |
| `home`       | `/home`                 | `home`             | 로그인 |
| `help`       | `/help`                 | `help`             | 로그인 |
| `help`       | `/help/write`           | `helpWrite`        | 로그인 |
| `help`       | `/help/:id`             | `helpDetail`       | 로그인 |
| `help`       | `/help/:id/answer`      | `helpAnswerWrite`  | 로그인 |
| `meetup`     | `/meetup/:id`           | `meetupDetail`     | 로그인 |
| `community`  | `/community`            | `community`        | 로그인 |
| `community`  | `/community/write`      | `communityWrite`   | 로그인 |
| `community`  | `/community/:id`        | `communityPost`    | 로그인 |
| `notification` | `/notifications`      | `notifications`    | 로그인 |
| `mypage`     | `/mypage`               | `mypage`           | 로그인 |
| `mypage`     | `/mypage/country`       | `countrySelect`    | 로그인 |
| `mypage`     | `/mypage/field`         | `myFieldSelect`    | 로그인 |
| `mypage`     | `/mypage/blocked`       | `blockedUsers`     | 로그인 |

- 표에 없는 새 화면 경로나 도메인이 애매한 경로는 사용자에게 확인

## HashRouter에서 전환하며 바뀐 것

| 위치 | 변경 |
| --- | --- |
| `vite.config.ts` | `base: './'` → `'/'` (하위 경로에서 JS·CSS·이미지 경로가 깨지지 않게) |
| `src/shared/lib/backButton.ts` | 현재 경로를 `location.hash` 대신 `location.pathname`으로 판단 |
| `src/shared/lib/analytics.ts` | 화면 이름 패턴을 `ROUTE_PATHS`로 변경. GA 화면 이름이 새 경로로 기록됨 (예: `/home/community` → `/community`) |
| Capacitor 설정 (FE-app 레포) | `server.url`(라이브 리로드) 사용 여부, 앱 시작 경로 확인 필요 |

- 개발 서버(Vite)는 하위 경로에서도 `index.html`을 돌려주므로 별도 설정 불필요

## Capacitor 실기기 확인 체크리스트

iOS·Android 실기기에서 각각 확인한다.

- [ ] 앱 첫 실행 시 로그인 상태에 맞는 화면(온보딩/홈)으로 진입
- [ ] 모든 경로로 이동 가능, 화면이 비거나 깨지지 않음
- [ ] 하위 경로(`/community/:id` 등)에서 이미지·영상·폰트가 정상 로드
- [ ] 하위 경로에 있는 상태에서 백그라운드 → 복귀 시 같은 화면 유지
- [ ] 하위 경로에 있는 상태에서 앱 강제 종료 → 재실행 시 정상 진입 (흰 화면 없음)
- [ ] Android 하드웨어 뒤로가기: 이전 화면 이동, 루트 화면에서 종료 확인 토스트 동작
- [ ] iOS 스와이프 뒤로가기 동작
- [ ] 인증 가드: 비로그인 상태로 보호 화면 진입 시 온보딩으로 이동
- [ ] 로그인 직후 뒤로가기 시 온보딩·로그인 화면으로 돌아가지 않음
- [ ] 소셜 로그인(Google, Apple) 후 학교 인증 상태에 맞는 화면으로 이동
- [ ] 외부 링크(이용약관 등) 열기 후 앱 복귀 시 화면 유지
- [ ] API 요청 정상 (웹뷰 Origin이 바뀌지 않았는지, CORS 에러 없음)
- [ ] Firebase Analytics 화면 이름이 새 경로 기준으로 기록됨
