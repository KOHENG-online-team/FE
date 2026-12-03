# 인증 흐름

## 로그인과 토큰

- 로그인/소셜 로그인(`/auth/login`, `/auth/social/google`, `/auth/social/apple`) 성공 시 `{ accessToken, user, nextStep }`을 받는다
- `accessToken`은 `src/shared/api/token.ts`로 저장/조회/삭제한다
- 인증이 필요한 요청에서 `401`이 오면 `request()`가 토큰을 삭제한다
- 이메일 인증은 가입/로그인 조건이 아니다

## 로그인 상태 (`src/shared/context/AuthProvider.tsx`, `useAuth`)

- 토큰이 있으면 내 정보(`GET /users/me`)를 쿼리(`userKeys.me`)로 조회하고, 그 결과가 `user`다
- 내 정보 조회가 **401일 때만** 로그아웃 상태로 본다. 오프라인 등 네트워크 오류는 로그인을 유지하고 재연결 시 다시 조회한다
- 로그인 상태에서는 내 정보를 받기 전까지 보호 화면을 띄우지 않는다. 네트워크 오류로 받지 못하면 연결 오류 화면(`ConnectionError`, 임시 디자인)을 보여준다
- 로그인 성공 시 내 정보 외 캐시를 지우고(이전 세션 데이터 제거), 응답의 `user`를 내 정보 캐시에 바로 넣는다
- 로그아웃 시 토큰을 지우고 쿼리 캐시 전체를 삭제한다 (다른 계정 데이터가 남지 않게)

## 가입 및 권한 단계

`PublicUser.nextStep`과 인증 응답 최상위 `nextStep`은 아래 우선순위로 계산된다.

| 조건                                          | `nextStep`             | 프론트 처리                                                        |
| --------------------------------------------- | ---------------------- | ------------------------------------------------------------------ |
| 학교 인증 미제출 또는 반려                    | `SCHOOL_VERIFICATION`  | 인정 자료 3종 중 하나를 제출. 반려이면 `reviewNote` 안내 후 재제출 |
| 인증 자료 제출 완료 + 프로필 미완성           | `PROFILE`              | 필수 프로필 입력                                                   |
| 인증 자료 제출 완료 + 프로필 완성 + 승인 대기 | `VERIFICATION_PENDING` | 홈·모임·게시판 열람만 허용하며 승인 대기 표시                      |
| 프로필 완성 + 학교 인증 승인                  | `COMPLETE`             | 작성·좋아요·모임 신청 허용                                         |

가입 순서는 `가입 → 학교 인증 자료 제출 → 프로필 완성 → 어드민 승인 대기`이다. 학교 이메일이나 소셜 로그인 provider에 의한 자동 승인은 없다.

## 프로필 완료 기준

`profileComplete=true`가 되려면 아래 필드가 모두 있어야 한다.

`name`, `nationalityCode`, `schoolName`, `department`, `studentType`, `enrollmentStatus`, `admissionYear`, `admissionMonth`

## 기능 잠금 기준

| 기능                | 조건                                                          |
| ------------------- | ------------------------------------------------------------- |
| 홈·모임·게시판 열람 | 로그인 JWT 필요. 학교 인증 상태 제한 없음                     |
| 게시글 작성         | `profileComplete=true` + `studentVerificationStatus=APPROVED` |
| 댓글 작성           | `profileComplete=true` + `studentVerificationStatus=APPROVED` |
| 좋아요/좋아요 취소  | `profileComplete=true` + `studentVerificationStatus=APPROVED` |
| 모임 신청           | `profileComplete=true` + `studentVerificationStatus=APPROVED` |
| 신청 안내 조회      | `profileComplete=true` + `studentVerificationStatus=APPROVED` |

홈·모임·게시판에 대한 비회원 요청은 `401 Unauthorized`로 거부된다. 로그인 이후에는 `nextStep`을 우선 사용해 가입 화면을 분기하고, 기능 호출에서 `PROFILE_INCOMPLETE` 또는 `SCHOOL_VERIFICATION_REQUIRED`가 반환되면 현재 사용자 정보를 다시 조회해 상태를 동기화한다.
