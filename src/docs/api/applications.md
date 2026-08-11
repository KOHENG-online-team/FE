### Application

| 필드               | 타입                                | 설명              |
| ------------------ | ----------------------------------- | ----------------- |
| `id`               | uuid                                | 신청 ID           |
| `userId`           | uuid                                | 신청자 ID         |
| `meetupId`         | uuid                                | 모임 ID           |
| `depositorName`    | string                              | 입금자명          |
| `status`           | `ApplicationStatus`                 | 신청 상태         |
| `confirmedAt`      | datetime \| null                    | 입금 확인 시각    |
| `completedAt`      | datetime \| null                    | 완료 시각         |
| `cancelledAt`      | datetime \| null                    | 취소 시각         |
| `cancelledBy`      | `USER` \| `ADMIN` \| `HOST` \| null | 취소 주체         |
| `cancelReason`     | string \| null                      | 취소 사유         |
| `refundPercentage` | number \| null                      | 환불률            |
| `refundAmount`     | number \| null                      | 환불 금액         |
| `adminMemo`        | string \| null                      | 어드민 메모       |
| `meetup`           | `Meetup`                            | 관계 로드 시 포함 |
| `user`             | `PublicUser`                        | 관계 로드 시 포함 |
| `createdAt`        | datetime                            | 신청 시각         |
| `updatedAt`        | datetime                            | 수정 시각         |

- 모든 Applications API는 User Auth가 필요합니다.

### GET `/applications/meetups/:meetupId/summary`

신청 전 입금/환불 안내를 조회합니다. 학교 인증 완료 사용자만 가능합니다.

Path:

| 이름       | 타입        | 설명    |
| ---------- | ----------- | ------- |
| `meetupId` | uuid/string | 모임 ID |

상태별 응답:

| Status | 조건                         | 응답                                                                                                                                                                                                                                     |
| ------ | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `200`  | 조회 성공                    | `{ meetup: { id,title,startsAt,locationName,locationAddress,locationGuide,priceAmount,currency,capacity,currentParticipants }, depositGuide: { bankName,bankAccountNumber,bankAccountHolder,depositorNameRequired:true,refundPolicy } }` |
| `400`  | 모임이 신청 가능 상태가 아님 | `This meetup is not open for application.`                                                                                                                                                                                               |
| `401`  | JWT 없음/만료/오류           | 공통 에러                                                                                                                                                                                                                                |
| `403`  | 프로필 미완료                | `{ code: "PROFILE_INCOMPLETE", message: "Profile completion is required." }`                                                                                                                                                             |
| `403`  | 학교 인증 미완료             | `{ code: "SCHOOL_VERIFICATION_REQUIRED", message: "School verification is required." }`                                                                                                                                                  |
| `404`  | 모임 없음                    | `Meetup not found.`                                                                                                                                                                                                                      |

### POST `/applications`

모임에 신청합니다.

Body:

| 필드            | 타입   | 필수 | 설명                |
| --------------- | ------ | ---- | ------------------- |
| `meetupId`      | uuid   | Y    | 모임 ID             |
| `depositorName` | string | Y    | 입금자명, 최대 35자 |

상태별 응답:

| Status | 조건                      | 응답                                                                                    |
| ------ | ------------------------- | --------------------------------------------------------------------------------------- |
| `201`  | 신청 성공                 | `Application` with `status="PENDING_DEPOSIT"`, `meetup`, `user`                         |
| `400`  | DTO 검증 실패             | 공통 에러                                                                               |
| `400`  | 모임이 `PUBLISHED`가 아님 | `This meetup is not open.`                                                              |
| `400`  | 모임 시작 시간이 지남     | `This meetup has already started.`                                                      |
| `401`  | JWT 없음/만료/오류        | 공통 에러                                                                               |
| `403`  | 프로필 미완료             | `{ code: "PROFILE_INCOMPLETE", message: "Profile completion is required." }`            |
| `403`  | 학교 인증 미완료          | `{ code: "SCHOOL_VERIFICATION_REQUIRED", message: "School verification is required." }` |
| `404`  | 모임 없음                 | `Meetup not found.`                                                                     |
| `409`  | 이미 신청함               | `You already applied to this meetup.`                                                   |
| `409`  | 정원 초과                 | `This meetup is full.`                                                                  |

### GET `/applications/me`

내 신청 목록을 조회합니다.

| Status | 조건               | 응답                          |
| ------ | ------------------ | ----------------------------- |
| `200`  | 성공               | `Application[]` with `meetup` |
| `401`  | JWT 없음/만료/오류 | 공통 에러                     |

### GET `/applications/:id`

신청 상세를 조회합니다. 본인 신청 또는 어드민만 조회 가능합니다.

Path:

| 이름 | 타입        | 설명    |
| ---- | ----------- | ------- |
| `id` | uuid/string | 신청 ID |

상태별 응답:

| Status | 조건                             | 응답                                  |
| ------ | -------------------------------- | ------------------------------------- |
| `200`  | 성공                             | `Application` with `meetup`, `user`   |
| `401`  | JWT 없음/만료/오류               | 공통 에러                             |
| `403`  | 본인 신청이 아니고 어드민도 아님 | `You cannot access this application.` |
| `404`  | 신청 없음                        | `Application not found.`              |

### PATCH `/applications/:id/cancel`

신청을 취소합니다. `PENDING_DEPOSIT`, `CONFIRMED` 상태만 취소 가능합니다.

Path:

| 이름 | 타입        | 설명    |
| ---- | ----------- | ------- |
| `id` | uuid/string | 신청 ID |

Body:

| 필드     | 타입   | 필수 | 설명                  |
| -------- | ------ | ---- | --------------------- |
| `reason` | string | N    | 취소 사유, 최대 300자 |

상태별 응답:

| Status | 조건                             | 응답                                                                                              |
| ------ | -------------------------------- | ------------------------------------------------------------------------------------------------- |
| `200`  | 취소 성공                        | `Application` with `status="CANCELLED"`, `cancelledBy="USER"`, `refundPercentage`, `refundAmount` |
| `400`  | 이미 취소/완료 등 취소 불가 상태 | `This application cannot be cancelled.`                                                           |
| `401`  | JWT 없음/만료/오류               | 공통 에러                                                                                         |
| `403`  | 본인 신청이 아니고 어드민도 아님 | `You cannot access this application.`                                                             |
| `404`  | 신청 없음                        | `Application not found.`                                                                          |

환불률:

| 조건             | 환불률 |
| ---------------- | ------ |
| 모임 3일 전 이상 | 100%   |
| 모임 1일 전 이상 | 50%    |
| 모임 1일 이내    | 0%     |
