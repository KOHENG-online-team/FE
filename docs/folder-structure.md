# 폴더 구조

도메인(feature) 기준으로 모으고, 2개 이상의 feature에서 쓰는 것만 `shared/`에 둔다.
프로젝트 규모에 맞게 단순하게 유지하고, 새 레이어를 추가하기 전에는 사용자에게 확인할 것.

## 구조

```
src/
├─ app/                # 앱 조립: App.tsx, router.tsx, queryClient.ts, 레이아웃·가드
├─ pages/              # 라우트 화면. features와 shared를 조립만 함
│  └─ {도메인}/
├─ features/           # 도메인별 컴포넌트·API·훅
│  └─ {도메인}/
│     ├─ components/
│     ├─ hooks/
│     ├─ api.ts        # API 함수와 응답 타입
│     ├─ queryKeys.ts  # 쿼리 키
│     ├─ types.ts
│     └─ index.ts      # 다른 feature·pages에 공개하는 진입점 (필요할 때만)
├─ shared/             # 2개 이상 feature에서 쓰는 것
│  ├─ components/
│  ├─ hooks/
│  ├─ api/             # client, token, config, auth·users API, 공용 타입·쿼리 키
│  ├─ lib/
│  └─ context/
├─ locales/           # 번역 파일 ko/en/zh.json (docs/i18n.md)
├─ assets/
│  ├─ icons/{size}/    # Icon 컴포넌트용 SVG (docs/design-system.md)
│  ├─ imgs/{도메인 또는 common}/
│  └─ videos/
├─ main.tsx            # Vite 진입점 (index.html이 참조). 플러그인 초기화 후 app/App 렌더
└─ index.css           # Tailwind @theme 토큰, 전역 스타일
```

## 도메인

| 도메인       | 범위                         |
| ------------ | ---------------------------- |
| `auth`       | 로그인, 학교 인증            |
| `onboarding` | 온보딩                       |
| `home`       | 홈, 이달의 모임/친구         |
| `meetup`     | 모임 상세, 모임 신청         |
| `community`  | 게시판, 게시글, 댓글, 신고   |
| `mypage`     | 마이페이지, 프로필, 국가 선택, 내 분야 선택, 차단한 사용자 |
| `help`       | 도움 홈, 도움 분야           |
| `notification` | 알림 목록                  |

새 도메인을 추가하거나 기존 파일이 어느 도메인인지 애매하면 사용자에게 확인할 것.

## 배치 규칙

### app/

- 앱 전체를 조립하는 파일만 둔다: `App.tsx`(Provider 조립), `router.tsx`, `queryClient.ts`, 레이아웃·가드
- 화면이나 도메인 로직은 두지 않는다
- 앱 시작 시 바로 불러오는 곳이라 feature의 `index.ts` 대신 필요한 파일을 직접 import 한다 (아래 features 규칙 참고)

### pages/

- 라우트 하나당 화면 컴포넌트 하나
- API 호출·상태 로직은 직접 두지 않고 `features/{도메인}`의 훅/컴포넌트를 사용
- 라우팅 규칙은 `docs/routing.md`

### features/{도메인}/

- 그 도메인에서만 쓰는 컴포넌트, 훅, API 함수, 타입, 상수/목데이터, Context를 둔다
- 다른 feature 폴더의 내부 파일을 import 하지 않는다. 두 개 이상의 feature에서 필요해지면 `shared/`로 옮긴다
- **예외**: 한 도메인에 속하는 것이 분명한데 다른 도메인에서도 쓰는 경우(예: auth의 `Login`, meetup의 `Meetup` 타입·신청 상태 Context)는 그 feature의 `index.ts`(공개 진입점)에서 export 하고, 다른 feature는 `index.ts`로만 import 한다
- `pages/`도 feature에 `index.ts`가 있으면 `index.ts`로 import 한다
- 단, `app/`처럼 앱 시작 시 바로 불러오는 파일은 `index.ts` 대신 필요한 파일을 직접 import 한다. `index.ts`로 import하면 lazy 로딩할 화면 코드까지 메인 번들에 포함되기 때문
- 컴포넌트는 개수와 상관없이 항상 `components/` 폴더에 둔다. 컴포넌트가 아닌 파일(`api.ts`, `types.ts` 등)은 하나뿐이면 폴더 없이 파일로 둔다

### shared/

- `shared/components/`: 도메인 지식이 없는 UI만 (Alert, Toast, GlassButton 등). API 호출 금지
  - 예외: `MainGnb`는 앱 전체 내비게이션이라 탭 이동 경로(경로 상수)를 직접 갖는다
- `shared/hooks/`: 여러 feature에서 쓰는 훅
- `shared/api/`: `request()` 클라이언트, 토큰, 환경 설정, 여러 도메인이 쓰는 API(`auth`, `users`)·응답 타입·쿼리 키(`userKeys`)
- `shared/lib/`: 공용 유틸. 플러그인 초기화는 여기 모듈로 두고 `main.tsx`에서 한 번만 호출
- `shared/context/`: 앱 전체에서 쓰는 전역 상태만. 한 도메인 안에서만 쓰는 Context는 그 feature 안에 둔다

## 이름 규칙

| 종류         | 규칙                    | 예                         |
| ------------ | ----------------------- | -------------------------- |
| 컴포넌트     | PascalCase `.tsx`       | `PostCard.tsx`             |
| 훅           | `use` + PascalCase `.ts` | `usePosts.ts`              |
| 그 외 모듈   | camelCase `.ts`         | `relativeTime.ts`          |
| 폴더         | 소문자 (kebab-case)     | `features/community/`      |

## 현재 상태

- 컴포넌트·데이터 파일은 이 구조로 이동 완료
- `app/`에는 `App.tsx`, `router.tsx`, `queryClient.ts`, `RootLayout.tsx`, `RequireAuth.tsx`, `RequireGuest.tsx`, `RootRedirect.tsx`가 있다 (`docs/routing.md`)
- 도메인별 API는 `features/{도메인}/api.ts`, 서버 데이터 조회·변경은 `features/{도메인}/hooks/`의 쿼리 훅으로 한다 (`docs/api/common.md`)
- `shared/hooks/`에는 `useAuth`, `useToast`가 있고, 각 Provider는 `shared/context/AuthProvider.tsx`, `shared/components/ToastProvider.tsx`에 있다
