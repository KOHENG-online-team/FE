### CommunityPost

| 필드            | 타입                 | 설명                  |
| --------------- | -------------------- | --------------------- |
| `id`            | uuid                 | 게시글 ID             |
| `title`         | string               | 제목                  |
| `body`          | string               | 본문                  |
| `language`      | string \| null       | 작성 언어             |
| `questionTopic` | string \| null       | 어드민 수동 질문 주제 |
| `viewCount`     | number               | 조회수                |
| `likeCount`     | number               | 좋아요 수             |
| `authorId`      | uuid                 | 작성자 ID             |
| `author`        | `PublicUser`         | 조회 시 포함          |
| `deletedAt`     | datetime \| null     | 삭제 시각             |
| `deletedById`   | uuid \| null         | 삭제자 ID             |
| `comments`      | `CommunityComment[]` | 상세 조회 시 포함     |
| `createdAt`     | datetime             | 생성 시각             |
| `updatedAt`     | datetime             | 수정 시각             |

### CommunityComment

| 필드          | 타입             | 설명         |
| ------------- | ---------------- | ------------ |
| `id`          | uuid             | 댓글 ID      |
| `postId`      | uuid             | 게시글 ID    |
| `authorId`    | uuid             | 작성자 ID    |
| `author`      | `PublicUser`     | 조회 시 포함 |
| `body`        | string           | 본문         |
| `language`    | string \| null   | 작성 언어    |
| `deletedAt`   | datetime \| null | 삭제 시각    |
| `deletedById` | uuid \| null     | 삭제자 ID    |
| `createdAt`   | datetime         | 생성 시각    |
| `updatedAt`   | datetime         | 수정 시각    |

모든 Community API는 User Auth가 필요합니다. 학교 인증 승인 전 사용자는 게시글과 댓글을 열람할 수 있지만 작성·좋아요는 할 수 없습니다.

### GET `/community/posts`

로그인 사용자가 게시글 목록을 조회합니다.

Query:

| 이름    | 타입   | 필수 | 기본값 | 설명   |
| ------- | ------ | ---- | ------ | ------ |
| `page`  | number | N    | `1`    | 페이지 |
| `limit` | number | N    | `20`   | 1~100  |

상태별 응답:

| Status | 조건               | 응답                                             |
| ------ | ------------------ | ------------------------------------------------ |
| `200`  | 성공               | `{ items: CommunityPost[], page, limit, total }` |
| `400`  | Query 검증 실패    | 공통 에러                                        |
| `401`  | JWT 없음/만료/오류 | 공통 에러                                        |

### GET `/community/posts/:id`

게시글 상세와 댓글을 조회합니다. 조회 성공 시 `viewCount`가 1 증가합니다.

Path:

| 이름 | 타입        | 설명      |
| ---- | ----------- | --------- |
| `id` | uuid/string | 게시글 ID |

상태별 응답:

| Status | 조건                    | 응답                            |
| ------ | ----------------------- | ------------------------------- |
| `200`  | 성공                    | `CommunityPost` with `comments` |
| `401`  | JWT 없음/만료/오류      | 공통 에러                       |
| `404`  | 게시글 없음 또는 삭제됨 | `Post not found.`               |

### POST `/community/posts`

학교 인증 완료 사용자가 게시글을 작성합니다.

Body:

| 필드       | 타입   | 필수 | 설명        |
| ---------- | ------ | ---- | ----------- |
| `title`    | string | Y    | 최대 160자  |
| `body`     | string | Y    | 최대 5000자 |
| `language` | string | N    | 최대 10자   |

상태별 응답:

| Status | 조건               | 응답                                                                                    |
| ------ | ------------------ | --------------------------------------------------------------------------------------- |
| `201`  | 작성 성공          | `CommunityPost`                                                                         |
| `400`  | DTO 검증 실패      | 공통 에러                                                                               |
| `401`  | JWT 없음/만료/오류 | 공통 에러                                                                               |
| `403`  | 학교 인증 미완료   | `{ code: "SCHOOL_VERIFICATION_REQUIRED", message: "School verification is required." }` |
| `403`  | 프로필 미완료      | `{ code: "PROFILE_INCOMPLETE", message: "Profile completion is required." }`            |

### POST `/community/posts/:id/comments`

학교 인증 완료 사용자가 댓글을 작성합니다.

Path:

| 이름 | 타입        | 설명      |
| ---- | ----------- | --------- |
| `id` | uuid/string | 게시글 ID |

Body:

| 필드       | 타입   | 필수 | 설명        |
| ---------- | ------ | ---- | ----------- |
| `body`     | string | Y    | 최대 2000자 |
| `language` | string | N    | 최대 10자   |

상태별 응답:

| Status | 조건                                | 응답               |
| ------ | ----------------------------------- | ------------------ |
| `201`  | 작성 성공                           | `CommunityComment` |
| `400`  | DTO 검증 실패                       | 공통 에러          |
| `401`  | JWT 없음/만료/오류                  | 공통 에러          |
| `403`  | 학교 인증 미완료 또는 프로필 미완료 | 기능 잠금 에러     |
| `404`  | 게시글 없음 또는 삭제됨             | `Post not found.`  |

### DELETE `/community/posts/:id`

본인 게시글만 삭제합니다. 운영자 삭제는 `/admin/community/posts/:id`를 사용합니다.

상태별 응답:

| Status | 조건                         | 응답                              |
| ------ | ---------------------------- | --------------------------------- |
| `200`  | 삭제 성공                    | `{ deleted: true }`               |
| `401`  | JWT 없음/만료/오류           | 공통 에러                         |
| `403`  | 작성자가 아님                | `You cannot delete this content.` |
| `404`  | 게시글 없음 또는 이미 삭제됨 | `Post not found.`                 |

### DELETE `/community/comments/:id`

본인 댓글만 삭제합니다. 운영자 삭제는 `/admin/community/comments/:id`를 사용합니다.

| Status | 조건                       | 응답                              |
| ------ | -------------------------- | --------------------------------- |
| `200`  | 삭제 성공                  | `{ deleted: true }`               |
| `401`  | JWT 없음/만료/오류         | 공통 에러                         |
| `403`  | 작성자가 아님              | `You cannot delete this content.` |
| `404`  | 댓글 없음 또는 이미 삭제됨 | `Comment not found.`              |

### POST `/community/posts/:id/likes`

학교 인증 완료 사용자가 게시글에 좋아요를 누릅니다. 이미 좋아요를 누른 상태면 idempotent하게 현재 상태를 반환합니다.

상태별 응답:

| Status | 조건                                | 응답                                 |
| ------ | ----------------------------------- | ------------------------------------ |
| `201`  | 신규 좋아요                         | `{ liked: true, likeCount: 기존+1 }` |
| `201`  | 이미 좋아요 상태                    | `{ liked: true, likeCount }`         |
| `401`  | JWT 없음/만료/오류                  | 공통 에러                            |
| `403`  | 학교 인증 미완료 또는 프로필 미완료 | 기능 잠금 에러                       |
| `404`  | 게시글 없음 또는 삭제됨             | `Post not found.`                    |

### DELETE `/community/posts/:id/likes`

게시글 좋아요를 취소합니다. 좋아요 상태가 아니어도 idempotent하게 현재 상태를 반환합니다.

| Status | 조건                                | 응답                                  |
| ------ | ----------------------------------- | ------------------------------------- |
| `200`  | 좋아요 취소                         | `{ liked: false, likeCount: 기존-1 }` |
| `200`  | 원래 좋아요 아님                    | `{ liked: false, likeCount }`         |
| `401`  | JWT 없음/만료/오류                  | 공통 에러                             |
| `403`  | 학교 인증 미완료 또는 프로필 미완료 | 기능 잠금 에러                        |
| `404`  | 게시글 없음 또는 삭제됨             | `Post not found.`                     |
