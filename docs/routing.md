# 라우팅

## 원칙

- **HashRouter** 사용 (Capacitor 앱에서 서버 라우팅 없이 동작하도록)
- 경로는 **도메인별 최상위**로 둔다. 도메인은 `docs/folder-structure.md`의 features 도메인과 맞춘다
- 경로 문자열은 **상수 한 곳**에서만 정의한다
- 라우트 정의는 `App.tsx`에서 분리한다
- 모든 화면은 **lazy import**로 불러온다
- 로그인/가입 단계에 따른 접근 제어는 **인증 가드**로 처리한다

## 경로 상수

- 경로 문자열은 routes 상수 파일 한 곳에 정의하고, `navigate()`·`<Navigate>`·`<Link>`에는 상수만 쓴다
- 파라미터가 있는 경로는 함수로 만든다 (예: `meetupDetail(id)`)
- 코드에 `"/community"` 같은 경로 문자열을 직접 쓰지 않는다

## 라우트 정의

- 라우트 목록(경로 ↔ 화면 컴포넌트)은 별도 router 파일에 둔다
- `App.tsx`에는 Provider 조립과 router 연결만 남긴다
- 화면 컴포넌트는 `src/pages/`에서 lazy import 한다

## 인증 가드

- 보호가 필요한 라우트는 가드 레이아웃 라우트 아래에 묶는다
- 비로그인 사용자는 로그인/온보딩으로 보낸다
- 로그인 사용자는 `nextStep`(`docs/api/auth-flow.md`)에 따라 가입 단계 화면으로 보낸다
- 화면 안에서 직접 리다이렉트 로직을 반복하지 않는다

## 목표 경로 (안)

| 도메인       | 현재 경로                  | 목표 경로             |
| ------------ | -------------------------- | --------------------- |
| `onboarding` | `/onboarding/:step`        | `/onboarding/:step`   |
| `auth`       | `/verify`                  | `/auth/verify`        |
| `auth`       | `/verify-complete`         | `/auth/verify/complete` |
| `home`       | `/home`                    | `/home`               |
| `meetup`     | `/home/meetup/:id`         | `/meetup/:id`         |
| `community`  | `/home/community`          | `/community`          |
| `community`  | `/home/community/write`    | `/community/write`    |
| `community`  | `/home/community/:id`      | `/community/:id`      |
| `mypage`     | `/mypage`                  | `/mypage`             |
| `mypage`     | `/mypage/country`          | `/mypage/country`     |

- 실제 변경은 별도 PR에서 진행. 표에 없는 새 화면 경로나 도메인이 애매한 경로는 사용자에게 확인
- Figma GNB의 help 탭 경로는 화면이 정해지면 추가
