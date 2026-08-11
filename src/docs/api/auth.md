### POST `/auth/signup`

이메일 회원가입. 계정과 JWT가 즉시 발급되며, 가입 직후 학교 인증 자료 제출 단계로 이동해야 합니다.

| 항목         | 값                 |
| ------------ | ------------------ |
| Auth         | Public             |
| Content-Type | `application/json` |

Body:

| 필드               | 타입                 | 필수 | 설명                        |
| ------------------ | -------------------- | ---- | --------------------------- |
| `email`            | string               | Y    | 이메일                      |
| `password`         | string               | Y    | 8자 이상, 특수문자 1개 이상 |
| `selectedLanguage` | `AppLanguage`        | N    | 기본 `ko`                   |
| `name`             | string               | N    | 최대 35자                   |
| `nationalityCode`  | string               | N    | ISO 2자리 코드              |
| `schoolName`       | string               | N    | 최대 120자                  |
| `department`       | string               | N    | 최대 100자                  |
| `studentType`      | `StudentType`        | N    | 학생 구분                   |
| `enrollmentStatus` | `EnrollmentStatus`   | N    | 재학 구분                   |
| `admissionYear`    | number               | N    | 1990~현재연도+1             |
| `admissionMonth`   | number               | N    | 1~12                        |
| `interestTags`     | string[]             | N    | 최대 10개, 각 40자          |
| `languages`        | string[]             | N    | 최대 10개, 각 40자          |
| `contactMethods`   | `ContactMethodDto[]` | N    | 연락 수단                   |

상태별 응답:

| Status | 조건                                                                             | 응답                                                                                                                          |
| ------ | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `201`  | 가입 성공                                                                        | `{ accessToken, user: PublicUser, nextStep: "SCHOOL_VERIFICATION", emailVerificationRequired: false, devVerificationToken? }` |
| `400`  | DTO 검증 실패, 잘못된 국적 코드, 입학 연/월 중 하나만 전달, 입학 연/월 범위 오류 | 공통 에러                                                                                                                     |
| `409`  | 이미 등록된 이메일                                                               | `Email is already registered.`                                                                                                |

### POST `/auth/login`

이메일 로그인. 성공 시 접속 로그가 저장됩니다.

| 항목         | 값                 |
| ------------ | ------------------ |
| Auth         | Public             |
| Content-Type | `application/json` |

Body:

| 필드       | 타입   | 필수 | 설명     |
| ---------- | ------ | ---- | -------- |
| `email`    | string | Y    | 이메일   |
| `password` | string | Y    | 비밀번호 |

상태별 응답:

| Status | 조건                                         | 응답                                                        |
| ------ | -------------------------------------------- | ----------------------------------------------------------- |
| `201`  | 로그인 성공                                  | `{ accessToken, user: PublicUser, nextStep: UserNextStep }` |
| `400`  | DTO 검증 실패                                | 공통 에러                                                   |
| `401`  | 이메일 없음, 로컬 계정 아님, 비밀번호 불일치 | `Invalid email or password.`                                |

### POST `/auth/social/google`

Google ID Token으로 로그인/가입합니다.

| 항목         | 값                 |
| ------------ | ------------------ |
| Auth         | Public             |
| Content-Type | `application/json` |

Body:

| 필드              | 타입             | 필수 | 설명                            |
| ----------------- | ---------------- | ---- | ------------------------------- |
| `identityToken`   | string           | Y    | Google ID Token                 |
| `nonce`           | string           | N    | nonce 검증이 필요한 경우        |
| 그 외 프로필 필드 | `SocialLoginDto` | N    | 신규 가입 시 초기 프로필로 저장 |

상태별 응답:

| Status | 조건                                                                           | 응답                                                                                                      |
| ------ | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `201`  | 기존 소셜 계정 로그인                                                          | `{ accessToken, user: PublicUser, nextStep: UserNextStep, provider: "GOOGLE", isNewUser: false }`         |
| `201`  | 최초 소셜 가입                                                                 | `{ accessToken, user: PublicUser, nextStep: "SCHOOL_VERIFICATION", provider: "GOOGLE", isNewUser: true }` |
| `400`  | provider가 이메일을 반환하지 않음                                              | `Social provider did not return an email...`                                                              |
| `400`  | 최초 가입인데 provider 이메일이 검증되지 않음                                  | `Verified provider email is required for first social signup.`                                            |
| `401`  | 토큰 구조/issuer/audience/nonce/signature/만료 오류, provider client id 미설정 | 소셜 토큰 관련 에러                                                                                       |
| `409`  | 소셜 계정이 다른 사용자에게 연결됨                                             | `This social account is already linked to another user.`                                                  |

### POST `/auth/social/apple`

Apple identity token으로 로그인/가입합니다. 요청/응답 구조는 Google과 같고 `provider` 값만 `APPLE`입니다. Apple/Google 및 이메일 도메인과 관계없이 모든 일반 사용자는 학교 인증 자료 제출과 어드민 승인이 필요합니다.

| Status | 조건                                     | 응답                                                                                      |
| ------ | ---------------------------------------- | ----------------------------------------------------------------------------------------- |
| `201`  | 성공                                     | `{ accessToken, user: PublicUser, nextStep: UserNextStep, provider: "APPLE", isNewUser }` |
| `400`  | 이메일 없음 또는 최초 가입 이메일 미검증 | 공통/소셜 에러                                                                            |
| `401`  | Apple 토큰 검증 실패                     | 소셜 토큰 관련 에러                                                                       |
| `409`  | 소셜 계정 충돌                           | `This social account is already linked to another user.`                                  |

### POST `/auth/email/verify`

이메일 인증 토큰을 소비합니다. 이메일 인증은 가입/로그인 조건은 아닙니다.

Body:

| 필드    | 타입   | 필수 | 설명             |
| ------- | ------ | ---- | ---------------- |
| `token` | string | Y    | 이메일 인증 토큰 |

상태별 응답:

| Status | 조건                       | 응답                                     |
| ------ | -------------------------- | ---------------------------------------- |
| `201`  | 인증 성공                  | `{ verified: true, user: PublicUser }`   |
| `400`  | 토큰 없음/만료/이미 사용됨 | `Invalid or expired verification token.` |

### POST `/auth/email/resend`

이메일 인증 메일을 재발송합니다.

Body:

| 필드    | 타입   | 필수 | 설명   |
| ------- | ------ | ---- | ------ |
| `email` | string | Y    | 이메일 |

상태별 응답:

| Status | 조건                  | 응답                                     |
| ------ | --------------------- | ---------------------------------------- |
| `201`  | 미가입 이메일         | `{ sent: true }`                         |
| `201`  | 미인증 사용자         | `{ sent: true }`                         |
| `201`  | 이미 이메일 인증 완료 | `{ sent: false, alreadyVerified: true }` |
| `400`  | DTO 검증 실패         | 공통 에러                                |
