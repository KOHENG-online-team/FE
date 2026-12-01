# 폴더 구조

도메인(feature) 기준으로 모으고, 여러 도메인에서 쓰는 것만 공용 폴더에 둔다.
프로젝트 규모에 맞게 단순하게 유지하고, 새 레이어를 추가하기 전에는 사용자에게 확인할 것.

## 구조

```
src/
├─ pages/              # 라우트 화면. features와 공용 컴포넌트를 조립만 함
│  └─ {도메인}/
├─ features/           # 도메인별 컴포넌트·API·훅
│  └─ {도메인}/
│     ├─ components/
│     ├─ hooks/
│     ├─ api.ts
│     └─ types.ts
├─ components/         # 여러 도메인에서 쓰는 공용 UI
├─ api/                # API 클라이언트(client, token, config), 공용 타입
├─ hooks/              # 여러 도메인에서 쓰는 공용 훅
├─ context/            # 전역 상태 (AuthContext 등)
├─ lib/                # 플러그인 초기화 모듈, 공용 유틸
└─ assets/
   ├─ imgs/{도메인 또는 common}/
   └─ videos/
```

## 도메인

| 도메인       | 범위                         |
| ------------ | ---------------------------- |
| `auth`       | 로그인, 학교 인증            |
| `onboarding` | 온보딩                       |
| `home`       | 홈, 이달의 모임/친구         |
| `meetup`     | 모임 상세, 모임 신청         |
| `community`  | 게시판, 게시글, 댓글, 신고   |
| `mypage`     | 마이페이지, 프로필, 국가 선택 |

새 도메인을 추가하거나 기존 파일이 어느 도메인인지 애매하면 사용자에게 확인할 것.

## 배치 규칙

### pages/

- 라우트 하나당 화면 컴포넌트 하나
- API 호출·상태 로직은 직접 두지 않고 `features/{도메인}`의 훅/컴포넌트를 사용
- 라우트는 hash router 사용

### features/{도메인}/

- 그 도메인에서만 쓰는 컴포넌트, 훅, API 함수, 타입, 상수/목데이터를 둔다
- 다른 feature 폴더를 import 하지 않는다. 두 개 이상의 도메인에서 필요해지면 공용 폴더(`components/`, `hooks/`, `lib/`)로 옮긴다
- 하위 폴더는 필요할 때만 만든다 (파일이 하나뿐이면 `api.ts`처럼 파일로 둠)

### 공용 폴더

- `components/`: 도메인 지식이 없는 UI만 (Alert, Toast, GlassButton 등). API 호출 금지
- `api/`: `request()` 클라이언트, 토큰, 환경 설정, 여러 도메인이 쓰는 응답 타입
- `lib/`: 플러그인 초기화는 여기 모듈로 두고 `main.tsx`에서 한 번만 호출
- `context/`: 앱 전체에서 쓰는 전역 상태만. 한 도메인 안에서만 쓰는 Context는 그 feature 안에 둔다

## 이름 규칙

| 종류         | 규칙                    | 예                         |
| ------------ | ----------------------- | -------------------------- |
| 컴포넌트     | PascalCase `.tsx`       | `PostCard.tsx`             |
| 훅           | `use` + PascalCase `.ts` | `usePosts.ts`              |
| 그 외 모듈   | camelCase `.ts`         | `relativeTime.ts`          |
| 폴더         | 소문자 (kebab-case)     | `features/community/`      |

## 현재 상태

- 아직 `features/`로 옮기기 전이다. 기존 파일 이동은 별도 PR에서 진행 (브랜치명은 그때 사용자에게 확인)
- 이동 전이라도 **새로 만드는 파일은 이 구조를 따른다**
