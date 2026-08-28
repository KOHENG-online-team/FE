# KONNECT API 명세서

| 항목                     | 값                                               |
| ------------------------ | ------------------------------------------------ |
| Production Base URL      | `https://konnect-be-g0fc.onrender.com`           |
| Local Base URL           | `http://localhost:3000`                          |
| Production Swagger UI    | `https://konnect-be-g0fc.onrender.com/docs`      |
| Production OpenAPI JSON  | `https://konnect-be-g0fc.onrender.com/docs-json` |
| Production OpenAPI YAML  | `https://konnect-be-g0fc.onrender.com/docs-yaml` |
| Local Swagger UI         | `http://localhost:3000/docs`                     |
| Local OpenAPI JSON       | `http://localhost:3000/docs-json`                |
| Local OpenAPI YAML       | `http://localhost:3000/docs-yaml`                |
| 인증 방식                | `Authorization: Bearer <accessToken>`            |
| 기본 Content-Type        | `application/json`                               |
| 파일 업로드 Content-Type | `multipart/form-data`                            |

## 공통 규칙

### 인증 구분

| 구분       | 설명                           |
| ---------- | ------------------------------ |
| Public     | 토큰 없이 호출 가능            |
| User Auth  | 로그인 JWT 필수                |
| Admin Auth | 로그인 JWT + `role=ADMIN` 필수 |

Public API는 `/auth/*`, `/countries`, `/health`입니다. 홈, 모임, 게시판을 포함한 나머지 사용자 API는 로그인 JWT가 필요합니다.

### 운영 환경 호출

- 브라우저 요청은 운영 환경의 `FRONTEND_ORIGIN`에 등록된 Origin만 허용됩니다. 여러 Origin은 쉼표로 구분합니다.
- 운영 환경에서 `FRONTEND_ORIGIN`이 비어 있으면 브라우저의 교차 출처 요청은 거부됩니다.
- 브라우저 및 Capacitor WebView의 `fetch` 요청은 CORS 대상이므로 실제 런타임 Origin을 `FRONTEND_ORIGIN`에 등록해야 합니다. WebView를 거치지 않는 네이티브 HTTP 플러그인 요청만 브라우저 CORS 정책의 적용을 받지 않습니다.

### 공통 에러 형식

Nest 기본 예외 응답 형식입니다. `message`는 문자열 또는 문자열 배열일 수 있습니다.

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

코드가 포함된 기능 잠금/인프라 에러는 `{ code, message }` 객체를 응답 본문으로 직접 반환합니다.

기능 잠금 에러 예시:

```json
{
  "code": "SCHOOL_VERIFICATION_REQUIRED",
  "message": "School verification is required."
}
```

### 공통 상태 코드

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

### 학생 인증 이미지 저장/조회

| 환경/설정                      | 저장 및 응답 동작                                                           |
| ------------------------------ | --------------------------------------------------------------------------- |
| 개발 기본값                    | `uploads/student-verifications`에 로컬 저장 후 `/uploads/...` 경로 반환     |
| 운영 기본값                    | S3 호환 스토리지 사용. `STORAGE_DRIVER`를 생략해도 `s3`로 동작              |
| `STORAGE_PUBLIC_BASE_URL` 설정 | 공개 Base URL과 객체 key를 결합한 URL 저장/반환                             |
| 공개 Base URL 없음             | DB에는 `s3://<bucket>/<key>`를 저장하고 관리자 목록 조회 시 서명 URL로 변환 |

비공개 객체의 관리자 조회용 서명 URL은 `STORAGE_SIGNED_URL_EXPIRES_SECONDS` 동안 유효하며 기본값은 600초입니다. 클라이언트는 서명 URL을 영구 저장하지 말고 관리자 목록을 다시 조회해 갱신해야 합니다.

## Enum

| 이름                              | 값                                                                                     |
| --------------------------------- | -------------------------------------------------------------------------------------- |
| `AppLanguage`                     | `ko`, `en`, `zh`                                                                       |
| `UserRole`                        | `USER`, `ADMIN`                                                                        |
| `AuthProvider`                    | `GOOGLE`, `APPLE`                                                                      |
| `ContactMethodType`               | `PHONE`, `KAKAO`, `INSTAGRAM`, `WECHAT`, `OTHER`                                       |
| `StudentType`                     | `INTERNATIONAL`, `KOREAN`                                                              |
| `EnrollmentStatus`                | `UNDERGRADUATE`, `GRADUATE`, `LANGUAGE_TRAINEE`, `EXCHANGE_STUDENT`, `OTHER`           |
| `StudentVerificationStatus`       | `NOT_SUBMITTED`, `PENDING`, `APPROVED`, `REJECTED`                                     |
| `StudentVerificationEvidenceType` | `ENROLLMENT_OR_ADMISSION_CERTIFICATE`, `LIBRARY_APP_SCREENSHOT`, `JBNU_APP_SCREENSHOT` |
| `UserNextStep`                    | `SCHOOL_VERIFICATION`, `PROFILE`, `VERIFICATION_PENDING`, `COMPLETE`                   |
| `ResidenceType`                   | `EXCHANGE`, `LANGUAGE`, `DEGREE`, `KOREAN_STUDENT`, `OTHER`                            |
| `LanguageLevel`                   | `NONE`, `BEGINNER`, `INTERMEDIATE`, `ADVANCED`, `NATIVE`                               |
| `MeetupStatus`                    | `DRAFT`, `PUBLISHED`, `CANCELLED`, `COMPLETED`                                         |
| `ApplicationStatus`               | `PENDING_DEPOSIT`, `CONFIRMED`, `COMPLETED`, `CANCELLED`                               |
| `AttendanceStatus`                | `ATTENDED`, `NO_SHOW`                                                                  |
| `AttendanceSource`                | `APPLICATION`, `MANUAL`                                                                |

## 공통 모델

### PublicUser

| 필드                        | 타입                        | 설명                                     |
| --------------------------- | --------------------------- | ---------------------------------------- |
| `id`                        | uuid                        | 사용자 ID                                |
| `email`                     | string                      | 이메일                                   |
| `name`                      | string \| null              | 이름/닉네임                              |
| `profileImageUrl`           | string \| null              | 프로필 이미지 공개 URL. 미설정 시 `null` |
| `nationalityCode`           | string \| null              | ISO 2자리 국적 코드                      |
| `nationalityName`           | string \| null              | 영문 국적명                              |
| `schoolName`                | string \| null              | 소속 학교                                |
| `department`                | string \| null              | 학과                                     |
| `studentType`               | `StudentType` \| null       | 유학생/한국 학생                         |
| `enrollmentStatus`          | `EnrollmentStatus` \| null  | 재학 구분                                |
| `admissionYear`             | number \| null              | 입학 연도                                |
| `admissionMonth`            | number \| null              | 입학 월                                  |
| `interestTags`              | string[]                    | 관심사                                   |
| `languages`                 | string[]                    | 사용/선택 언어                           |
| `selectedLanguage`          | `AppLanguage`               | 앱 표시 언어                             |
| `profileComplete`           | boolean                     | 필수 프로필 완료 여부                    |
| `nextStep`                  | `UserNextStep`              | 현재 사용자가 진행할 가입/인증 단계      |
| `role`                      | `UserRole`                  | 권한                                     |
| `emailVerifiedAt`           | datetime \| null            | 이메일 인증 시각                         |
| `studentVerificationStatus` | `StudentVerificationStatus` | 학교 인증 상태                           |
| `schoolVerifiedAt`          | datetime \| null            | 학교 인증 완료 시각                      |
| `contactMethods`            | `ContactMethod[]`           | 연락 수단                                |
| `onboardingProfile`         | `OnboardingProfile` \| null | 온보딩 부가 정보                         |
| `createdAt`                 | datetime                    | 가입 시각                                |
| `updatedAt`                 | datetime                    | 수정 시각                                |

### ContactMethod

| 필드        | 타입                | 설명                 |
| ----------- | ------------------- | -------------------- |
| `id`        | uuid                | 연락 수단 ID         |
| `type`      | `ContactMethodType` | 연락 수단 종류       |
| `appName`   | string \| null      | `OTHER`일 때 앱 이름 |
| `value`     | string              | 연락처 값            |
| `userId`    | uuid                | 사용자 ID            |
| `createdAt` | datetime            | 생성 시각            |
| `updatedAt` | datetime            | 수정 시각            |

### OnboardingProfile

| 필드                 | 타입                    | 설명             |
| -------------------- | ----------------------- | ---------------- |
| `id`                 | uuid                    | 온보딩 ID        |
| `userId`             | uuid                    | 사용자 ID        |
| `hasSeenIntro`       | boolean                 | 인트로 확인 여부 |
| `residenceType`      | `ResidenceType` \| null | 거주/체류 유형   |
| `residenceOtherText` | string \| null          | 기타 입력        |
| `koreanLevel`        | `LanguageLevel` \| null | 한국어 수준      |
| `englishLevel`       | `LanguageLevel` \| null | 영어 수준        |
| `createdAt`          | datetime                | 생성 시각        |
| `updatedAt`          | datetime                | 수정 시각        |
