### MonthlyFriend

출석 완료된 동일 모임의 회원을 월별로 분류한 응답 항목입니다. 계정 없이 수동 등록된 현장 참석자는 제외됩니다.

| 필드                | 타입           | 설명                                                 |
| ------------------- | -------------- | ---------------------------------------------------- |
| `userId`            | uuid           | 친구 사용자 ID                                       |
| `name`              | string \| null | 이름                                                 |
| `nationalityCode`   | string \| null | ISO 3166-1 alpha-2 국적 코드                         |
| `nationalityName`   | string \| null | 국적명                                               |
| `profileImageUrl`   | null           | v1에는 프로필 사진이 없어 항상 `null`                |
| `firstMetAt`        | datetime       | 처음 함께 참석한 모임 시작 시각                      |
| `lastMetAt`         | datetime       | 조회 월 말까지 마지막으로 함께 참석한 모임 시작 시각 |
| `meetCount`         | number         | 조회 월 말까지 함께 참석한 고유 모임 수              |
| `metThisMonthCount` | number         | 조회 월에 함께 참석한 고유 모임 수                   |

## Friends API

### GET `/friends/monthly`

로그인 사용자의 실제 출석 기록을 기준으로 선택한 월에 함께 모임에 참석한 회원을 조회합니다. 조회 월에 처음 함께 참석한 회원은 `newFriends`, 그 이전에도 함께 참석한 이력이 있는 회원은 `reunitedFriends`로 분류합니다. 월 경계는 한국 시간(`Asia/Seoul`) 기준이며, 같은 모임에 중복 출석 기록이 있어도 1회로 계산합니다.

| 항목 | 값        |
| ---- | --------- |
| Auth | User Auth |

Query:

| 이름    | 타입    | 필수 | 기본값         | 설명      |
| ------- | ------- | ---- | -------------- | --------- |
| `year`  | integer | N    | 현재 한국 연도 | 2000~2100 |
| `month` | integer | N    | 현재 한국 월   | 1~12      |

상태별 응답:

| Status | 조건               | 응답                                                                                                                  |
| ------ | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `200`  | 성공               | `{ year, month, newFriendCount, reunitedFriendCount, newFriends: MonthlyFriend[], reunitedFriends: MonthlyFriend[] }` |
| `400`  | Query 검증 실패    | 공통 에러                                                                                                             |
| `401`  | JWT 없음/만료/오류 | 공통 에러                                                                                                             |

`ATTENDED` 상태인 출석만 사용하며, 본인과 계정 없이 이름만 수동 등록된 참석자는 목록에서 제외됩니다. `firstMetAt`이 조회 월 안이면 신규 친구, 조회 월보다 이전이면 다시 만난 친구입니다.
