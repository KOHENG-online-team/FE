## Users API

모든 Users API는 User Auth가 필요합니다.

### GET `/users/me`

내 프로필과 인증 상태를 조회합니다.

| Status | 조건               | 응답              |
| ------ | ------------------ | ----------------- |
| `200`  | 성공               | `PublicUser`      |
| `401`  | JWT 없음/만료/오류 | 공통 에러         |
| `404`  | 토큰 사용자 없음   | `User not found.` |

### PATCH `/users/me`

프로필과 선택 언어를 수정합니다.

Body: `UpdateProfileDto`

| 필드               | 타입               | 필수 | 설명            |
| ------------------ | ------------------ | ---- | --------------- |
| `name`             | string             | N    | 최대 35자       |
| `nationalityCode`  | string             | N    | ISO 2자리 코드  |
| `department`       | string             | N    | 최대 100자      |
| `schoolName`       | string             | N    | 최대 120자      |
| `studentType`      | `StudentType`      | N    | 학생 구분       |
| `enrollmentStatus` | `EnrollmentStatus` | N    | 재학 구분       |
| `admissionYear`    | number             | N    | 1990~현재연도+1 |
| `admissionMonth`   | number             | N    | 1~12            |
| `interestTags`     | string[]           | N    | 최대 10개       |
| `languages`        | string[]           | N    | 최대 10개       |
| `selectedLanguage` | `AppLanguage`      | N    | 앱 언어         |

상태별 응답:

| Status | 조건                                             | 응답              |
| ------ | ------------------------------------------------ | ----------------- |
| `200`  | 수정 성공                                        | `PublicUser`      |
| `400`  | DTO 검증 실패, 잘못된 국적 코드, 입학 연/월 오류 | 공통 에러         |
| `401`  | JWT 없음/만료/오류                               | 공통 에러         |
| `404`  | 사용자 없음                                      | `User not found.` |

### PATCH `/users/me/profile-image`

내 프로필 이미지를 새로 등록하거나 기존 이미지를 교체합니다. 기존에 이 API로 올린 이미지는 교체 성공 후 스토리지에서 삭제됩니다.

| 항목         | 값                        |
| ------------ | ------------------------- |
| Auth         | User Auth                 |
| Content-Type | `multipart/form-data`     |
| 파일 제한    | JPEG, PNG, WebP, 최대 5MB |

Form Data:

| 필드    | 타입   | 필수 | 설명             |
| ------- | ------ | ---- | ---------------- |
| `image` | binary | Y    | 새 프로필 이미지 |

상태별 응답:

| Status | 조건                    | 응답                                                                                         |
| ------ | ----------------------- | -------------------------------------------------------------------------------------------- |
| `200`  | 등록/교체 성공          | `profileImageUrl`이 갱신된 `PublicUser`                                                      |
| `400`  | 파일 없음               | `Profile image is required.`                                                                 |
| `400`  | 지원하지 않는 파일 형식 | `Only JPEG, PNG, and WebP images are allowed.`                                               |
| `401`  | JWT 없음/만료/오류      | 공통 에러                                                                                    |
| `404`  | 사용자 없음             | `User not found.`                                                                            |
| `413`  | 이미지가 5MB를 초과     | 공통 에러                                                                                    |
| `500`  | S3/R2 업로드 실패       | `{ code: "OBJECT_STORAGE_UPLOAD_FAILED", message: "Failed to upload object storage file." }` |
| `503`  | S3/R2 설정 누락         | `{ code: "OBJECT_STORAGE_NOT_CONFIGURED", message: "Object storage is not configured." }`    |

운영 성공 응답의 `profileImageUrl`은 `https://konnect-be-g0fc.onrender.com/media/profile-images/<fileName>` 형식의 만료되지 않는 URL입니다.

### DELETE `/users/me/profile-image`

내 프로필 이미지를 제거합니다. 이미지가 없어도 성공하며 멱등적으로 사용할 수 있습니다.

| Status | 조건                            | 응답                                  |
| ------ | ------------------------------- | ------------------------------------- |
| `200`  | 삭제 성공 또는 기존 이미지 없음 | `profileImageUrl=null`인 `PublicUser` |
| `401`  | JWT 없음/만료/오류              | 공통 에러                             |
| `404`  | 사용자 없음                     | `User not found.`                     |

### DELETE `/users/me`

현재 계정을 soft delete 방식으로 탈퇴 처리합니다. 별도 Body는 없습니다. `users.deletedAt`이 기록되고 기존 이메일 로그인 정보와 소셜 계정 연결은 제거됩니다. 인증 요청, 모임 신청·출석, 접속 로그, 게시글·댓글·좋아요와 업로드 파일은 기존 사용자 ID에 보존됩니다. 성공 이후 기존 JWT와 로그인은 더 이상 사용할 수 없습니다.

탈퇴 후 같은 이메일 또는 같은 Apple/Google 계정으로 다시 가입할 수 있습니다. 재가입 시 새로운 `userId`가 생성되며 과거 사용자 ID에 남은 데이터는 새 계정에 연결되지 않습니다.

| Status | 조건               | 응답                                                                                                                          |
| ------ | ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `200`  | 탈퇴 성공          | `{ "deleted": true }`                                                                                                         |
| `401`  | JWT 없음/만료/오류 | 공통 에러                                                                                                                     |
| `403`  | 운영자 계정        | `{ "code": "ADMIN_ACCOUNT_DELETION_NOT_ALLOWED", "message": "Administrator accounts cannot be deleted with this endpoint." }` |
| `404`  | 사용자 없음        | `User not found.`                                                                                                             |

### PUT `/users/me/contact-methods`

연락 수단 전체를 교체합니다. 기존 연락 수단은 삭제되고 요청값으로 대체됩니다.

Body:

| 필드             | 타입                 | 필수 | 설명     |
| ---------------- | -------------------- | ---- | -------- |
| `contactMethods` | `ContactMethodDto[]` | Y    | 1개 이상 |

`ContactMethodDto`:

| 필드      | 타입                | 필수                | 설명         |
| --------- | ------------------- | ------------------- | ------------ |
| `type`    | `ContactMethodType` | Y                   | 연락 수단    |
| `appName` | string              | `type=OTHER`일 때 Y | 기타 앱 이름 |
| `value`   | string              | Y                   | 연락처 값    |

상태별 응답:

| Status | 조건               | 응답              |
| ------ | ------------------ | ----------------- |
| `200`  | 교체 성공          | `PublicUser`      |
| `400`  | DTO 검증 실패      | 공통 에러         |
| `401`  | JWT 없음/만료/오류 | 공통 에러         |
| `404`  | 사용자 없음        | `User not found.` |

### PATCH `/users/me/onboarding`

온보딩 부가 정보를 수정합니다.

Body:

| 필드                 | 타입            | 필수                         | 설명             |
| -------------------- | --------------- | ---------------------------- | ---------------- |
| `hasSeenIntro`       | boolean         | N                            | 인트로 확인 여부 |
| `residenceType`      | `ResidenceType` | N                            | 거주/체류 유형   |
| `residenceOtherText` | string          | `residenceType=OTHER`일 때 Y | 최대 80자        |
| `koreanLevel`        | `LanguageLevel` | N                            | 한국어 수준      |
| `englishLevel`       | `LanguageLevel` | N                            | 영어 수준        |

상태별 응답:

| Status | 조건               | 응답              |
| ------ | ------------------ | ----------------- |
| `200`  | 수정 성공          | `PublicUser`      |
| `400`  | DTO 검증 실패      | 공통 에러         |
| `401`  | JWT 없음/만료/오류 | 공통 에러         |
| `404`  | 사용자 없음        | `User not found.` |

### POST `/users/me/student-verifications`

학교 인증 증빙 이미지를 제출합니다.

| 항목         | 값                         |
| ------------ | -------------------------- |
| Auth         | User Auth                  |
| Content-Type | `multipart/form-data`      |
| 파일 제한    | 5MB, `image/*` MIME만 허용 |

Form Data:

| 필드           | 타입                              | 필수 | 설명           |
| -------------- | --------------------------------- | ---- | -------------- |
| `evidenceType` | `StudentVerificationEvidenceType` | Y    | 증빙 자료 종류 |
| `image`        | file                              | Y    | 증빙 이미지    |

상태별 응답:

| Status | 조건                                 | 응답                                                                                                          |
| ------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `201`  | 제출 성공                            | `StudentVerification` with `status="PENDING"`, `nextStep="PROFILE"` 또는 `"VERIFICATION_PENDING"`             |
| `400`  | 파일 없음                            | `Student verification image is required.`                                                                     |
| `400`  | 이미지가 아닌 파일                   | `Only image files are allowed.`                                                                               |
| `400`  | DTO 검증 실패                        | 공통 에러                                                                                                     |
| `401`  | JWT 없음/만료/오류                   | 공통 에러                                                                                                     |
| `413`  | 이미지가 5MB를 초과                  | 공통 에러                                                                                                     |
| `404`  | 사용자 없음                          | `User not found.`                                                                                             |
| `409`  | 이미 승인 대기 중                    | `{ "code": "STUDENT_VERIFICATION_ALREADY_PENDING", "message": "Student verification is already pending." }`   |
| `409`  | 이미 승인 완료                       | `{ "code": "STUDENT_VERIFICATION_ALREADY_APPROVED", "message": "Student verification is already approved." }` |
| `500`  | S3/R2 업로드 실패                    | `{ "code": "OBJECT_STORAGE_UPLOAD_FAILED", "message": "Failed to upload object storage file." }`              |
| `503`  | S3/R2 클라이언트 또는 버킷 설정 누락 | `{ "code": "OBJECT_STORAGE_NOT_CONFIGURED", "message": "Object storage is not configured." }`                 |

제출은 `studentVerificationStatus=NOT_SUBMITTED` 또는 `REJECTED`일 때만 가능합니다. 성공하면 사용자 상태가 `PENDING`으로 변경됩니다.

운영 환경에서 `STORAGE_PUBLIC_BASE_URL`이 없으면 성공 응답의 `evidenceImageUrl`은 DB 저장값인 `s3://<bucket>/<key>`일 수 있습니다. 실제 이미지 열람은 관리자 인증 요청 목록 API가 반환하는 서명 URL을 사용합니다.
