### Meetup

| 필드                  | 타입           | 설명                                                           |
| --------------------- | -------------- | -------------------------------------------------------------- |
| `id`                  | uuid           | 모임 ID                                                        |
| `title`               | string         | 제목                                                           |
| `description`         | string         | 설명                                                           |
| `imageUrl`            | string \| null | 이미지 URL                                                     |
| `startsAt`            | datetime       | 시작 시각                                                      |
| `locationName`        | string         | 장소명                                                         |
| `locationAddress`     | string \| null | 주소                                                           |
| `locationGuide`       | string \| null | 찾아오는 법                                                    |
| `priceAmount`         | number         | 참가비                                                         |
| `currency`            | string         | 통화. 기본 `KRW`                                               |
| `capacity`            | number         | 정원                                                           |
| `hostName`            | string         | 주최자명                                                       |
| `hostDescription`     | string \| null | 주최자 설명                                                    |
| `theme`               | string \| null | 테마                                                           |
| `status`              | `MeetupStatus` | 모임 상태                                                      |
| `studentOnly`         | boolean        | 학생 전용 여부                                                 |
| `isRecommended`       | boolean        | 추천 표시 여부                                                 |
| `isPopular`           | boolean        | 인기 표시 여부                                                 |
| `bankName`            | string \| null | 입금 은행                                                      |
| `bankAccountNumber`   | string \| null | 입금 계좌                                                      |
| `bankAccountHolder`   | string \| null | 예금주                                                         |
| `createdById`         | uuid \| null   | 등록 어드민 ID                                                 |
| `currentParticipants` | number         | 활성 신청 수. `PENDING_DEPOSIT`, `CONFIRMED`, `COMPLETED` 포함 |
| `isFull`              | boolean        | 정원 초과 여부                                                 |
| `canApply`            | boolean        | `PUBLISHED`이고 정원 미달이며 시작 전이면 true                 |
| `createdAt`           | datetime       | 생성 시각                                                      |
| `updatedAt`           | datetime       | 수정 시각                                                      |

### GET `/meetups`

로그인 사용자가 모임 목록을 조회합니다. 학교 인증 승인 전에도 열람할 수 있습니다.

| 항목 | 값        |
| ---- | --------- |
| Auth | User Auth |

Query:

| 이름          | 타입           | 필수 | 기본값      | 설명                     |
| ------------- | -------------- | ---- | ----------- | ------------------------ |
| `theme`       | string         | N    | -           | 테마 필터. 대소문자 무시 |
| `studentOnly` | boolean        | N    | -           | 학생 전용 여부           |
| `recommended` | boolean        | N    | -           | 추천 여부                |
| `popular`     | boolean        | N    | -           | 인기 여부                |
| `onlyOpen`    | boolean        | N    | -           | 신청 가능 모임만 반환    |
| `from`        | ISO datetime   | N    | -           | 시작 시각 이상           |
| `to`          | ISO datetime   | N    | -           | 시작 시각 이하           |
| `status`      | `MeetupStatus` | N    | `PUBLISHED` | 상태 필터                |
| `page`        | number         | N    | `1`         | 페이지                   |
| `limit`       | number         | N    | `20`        | 1~100                    |

상태별 응답:

| Status | 조건               | 응답                                      |
| ------ | ------------------ | ----------------------------------------- |
| `200`  | 성공               | `{ items: Meetup[], page, limit, total }` |
| `400`  | Query 검증 실패    | 공통 에러                                 |
| `401`  | JWT 없음/만료/오류 | 공통 에러                                 |

### GET `/meetups/:id`

로그인 사용자가 모임 상세를 조회합니다. 학교 인증 승인 전에도 열람할 수 있습니다.

Path:

| 이름 | 타입        | 설명    |
| ---- | ----------- | ------- |
| `id` | uuid/string | 모임 ID |

상태별 응답:

| Status | 조건               | 응답                                                      |
| ------ | ------------------ | --------------------------------------------------------- |
| `200`  | 성공               | `Meetup` with `currentParticipants`, `isFull`, `canApply` |
| `401`  | JWT 없음/만료/오류 | 공통 에러                                                 |
| `404`  | 모임 없음          | `Meetup not found.`                                       |
