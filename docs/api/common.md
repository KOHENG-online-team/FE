# API 공통 규칙

엔드포인트별 요청/응답 명세는 **Swagger가 정본**이다. 이 폴더에는 Swagger에 없는 공통 규칙만 둔다.

- 인증 흐름·기능 잠금: [auth-flow.md](./auth-flow.md)
- 공통 코드(Enum): [enums.md](./enums.md)
- 백엔드 요청 목록: [backend-requests.md](./backend-requests.md)

## Swagger 접근

서버 주소는 문서에 적지 않고 `.env`의 `VITE_API_BASE_URL`로 관리한다.

| 항목         | 경로                             |
| ------------ | -------------------------------- |
| Swagger UI   | `{VITE_API_BASE_URL}/docs`       |
| OpenAPI JSON | `{VITE_API_BASE_URL}/docs-json`  |
| OpenAPI YAML | `{VITE_API_BASE_URL}/docs-yaml`  |
| 로컬 서버    | `http://localhost:3000/docs`     |

## 요청 형식

| 항목                     | 값                                    |
| ------------------------ | ------------------------------------- |
| 인증 헤더                | `Authorization: Bearer <accessToken>` |
| 기본 Content-Type        | `application/json`                    |
| 파일 업로드 Content-Type | `multipart/form-data`                 |

- 모든 요청은 `src/shared/api/client.ts`의 `request()`를 통해 보낸다 (토큰 헤더, 에러 파싱, 401 시 토큰 삭제 처리)

## 화면에서 데이터 사용 (TanStack Query)

서버 데이터는 **TanStack Query**(v5)로 다룬다.

| 계층 | 위치 | 역할 |
| --- | --- | --- |
| 요청 | `src/shared/api/client.ts` `request()` | fetch, 토큰, 에러 변환 |
| API 함수 | `features/{도메인}/api.ts` | `request()`를 호출하는 도메인별 함수와 응답 타입 |
| 쿼리 키 | `features/{도메인}/queryKeys.ts` | 도메인별 쿼리 키 |
| 쿼리 훅 | `features/{도메인}/hooks/` | `useQuery`/`useMutation`으로 API 함수를 감싼 훅 (파일 하나에 훅 하나) |
| 화면 | `pages/`, 컴포넌트 | 쿼리 훅만 사용 |

- 여러 도메인이 함께 쓰는 API(`auth`, `users`)와 키(`userKeys`)는 `src/shared/api/`에 둔다. `AuthProvider`(shared)가 쓰기 때문
- 화면에서 `useEffect` + `useState`로 서버 데이터를 직접 불러오지 않는다
- 쿼리 키는 `queryKeys.ts`에만 정의한다 (화면에서 배열 키를 직접 쓰지 않음)
- API 응답을 화면용 데이터로 바꾸는 변환(`mapApi...`)은 훅의 `select`에서 한다. `select` 함수는 컴포넌트 밖에 정의한다
- 서버 데이터를 Context나 별도 전역 상태에 복사해 두지 않는다
- 조회 실패 로그는 `QueryClient`에서 한 번에 남기므로 화면마다 `console.error`를 쓰지 않는다

### 기본 옵션 (`src/app/queryClient.ts`)

| 옵션 | 값 | 이유 |
| --- | --- | --- |
| `staleTime` | 30초 | 화면을 오갈 때 같은 데이터를 매번 다시 요청하지 않음 |
| 조회 `retry` | 1회. 4xx는 재시도 안 함 | 일시적인 네트워크·서버 오류만 재시도. 4xx는 다시 요청해도 결과가 같음 |
| 변경 `retry` | 안 함 | 같은 요청이 두 번 처리되지 않게 |
| 앱 복귀 시 재조회 | 기본값(켜짐) | 앱이 백그라운드에서 돌아오면 오래된 데이터 갱신 |

쿼리별로 다르게 둔 것:

| 쿼리 | 옵션 | 이유 |
| --- | --- | --- |
| 내 신청 목록 | `staleTime: 0` | 어드민 입금 확인(참가 확정)을 화면에 들어올 때마다 반영 |
| 국가 목록 | `staleTime: Infinity` | 거의 바뀌지 않음 |
| 차단한 사용자 목록 | `staleTime: 0`, 커뮤니티·도움 차단 목록을 끝까지 받아 합침 (`fetchAllPages`) | 차단한 결과를 들어올 때마다 반영. 두 목록을 섞어 최근 차단 순으로 정렬 |

### 변경(`useMutation`) 후 캐시 갱신

- 응답에 바뀐 데이터가 그대로 오면 `setQueryData`로 바로 반영한다 (예: 프로필 수정 → 내 정보)
- 그 외에는 영향받는 쿼리를 `invalidateQueries`로 다시 조회한다 (예: 글쓰기 → 게시글 목록)
- 차단 해제는 여러 도메인의 목록(게시글·댓글 등)에 영향을 줘서 전체 쿼리를 `invalidateQueries()`로 갱신한다
- 게시글 상세는 댓글 작성·삭제·좋아요 결과를 `setQueryData`로 반영하고 다시 조회하지 않는다
- 화면에서는 `mutateAsync`를 `try/catch`로 감싸 에러 토스트를 띄우고, 진행 중 상태는 `isPending`을 쓴다
- 로그인·로그아웃은 `AuthProvider`에서 처리한다 (로그인 응답을 내 정보 캐시에 넣고, 로그아웃 시 캐시 전체 삭제)

## 인증 구분

| 구분       | 설명                           |
| ---------- | ------------------------------ |
| Public     | 토큰 없이 호출 가능            |
| User Auth  | 로그인 JWT 필수                |
| Admin Auth | 로그인 JWT + `role=ADMIN` 필수 |

Public API는 `/auth/*`, `/countries`, `/health`이다. 홈, 모임, 게시판을 포함한 나머지 사용자 API는 로그인 JWT가 필요하다.

## 운영 환경 호출 (CORS)

- 브라우저 요청은 운영 환경의 `FRONTEND_ORIGIN`에 등록된 Origin만 허용된다. 여러 Origin은 쉼표로 구분한다.
- 운영 환경에서 `FRONTEND_ORIGIN`이 비어 있으면 브라우저의 교차 출처 요청은 거부된다.
- 브라우저 및 Capacitor WebView의 `fetch` 요청은 CORS 대상이므로 실제 런타임 Origin을 `FRONTEND_ORIGIN`에 등록해야 한다. WebView를 거치지 않는 네이티브 HTTP 플러그인 요청만 CORS 정책의 적용을 받지 않는다.

## 에러 응답 형식

Nest 기본 예외 응답 형식이다. `message`는 문자열 또는 문자열 배열일 수 있다.

```json
{
  "message": "Error message",
  "error": "Bad Request",
  "statusCode": 400
}
```

검증 실패 예시:

```json
{
  "message": ["email must be an email"],
  "error": "Bad Request",
  "statusCode": 400
}
```

코드가 포함된 기능 잠금/인프라 에러는 `{ code, message }` 객체를 응답 본문으로 직접 반환한다.

```json
{
  "code": "SCHOOL_VERIFICATION_REQUIRED",
  "message": "School verification is required."
}
```

프론트에서는 `ApiError`(`src/shared/api/client.ts`)로 받으며 `status`, `code`, `messages`로 구분한다.

## 공통 상태 코드

| Status                      | 의미                                                        |
| --------------------------- | ----------------------------------------------------------- |
| `200 OK`                    | 조회, 수정, 삭제, 상태 변경 성공                            |
| `201 Created`               | `POST` 생성/처리 성공                                       |
| `400 Bad Request`           | DTO 검증 실패, 잘못된 상태 전환, 날짜 범위 오류 등          |
| `401 Unauthorized`          | JWT 없음/만료/유효하지 않음, 소셜 토큰 검증 실패            |
| `403 Forbidden`             | 사용자 권한 부족, 학교 인증/프로필 미완료, 본인 리소스 아님 |
| `404 Not Found`             | 대상 리소스 없음                                            |
| `409 Conflict`              | 이메일 중복, 이미 신청, 정원 초과, 소셜 계정 충돌           |
| `413 Payload Too Large`     | 업로드 파일 크기 제한 초과                                  |
| `500 Internal Server Error` | 오브젝트 스토리지 업로드 실패 등 서버 내부 오류             |
| `503 Service Unavailable`   | 운영 오브젝트 스토리지 설정 누락 등 외부 인프라 사용 불가   |
