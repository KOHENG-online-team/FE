# 코드 스타일

## 주석

- 한글로 작성한다
- **설명이 필요한 부분에만** 단다: 왜 이렇게 했는지, 코드만 봐서는 알기 어려운 의도·제약·우회 처리
- 코드를 그대로 풀어 쓰는 주석은 달지 않는다 (예: `// 상태를 true로 변경`)
- 짧게 쓴다. 한두 줄을 넘기면 코드 구조나 이름으로 드러낼 수 없는지 먼저 고민한다
- 이름이나 타입만 봐도 아는 설명은 달지 않는다
  - 필드·props 설명 (예: `/** 국기 표시용 ISO 국가 코드 */`, `/** 상세 주소. 비어 있으면 null */`)
  - 함수·훅 이름을 풀어 쓴 설명 (예: `/** 게시글 삭제 */`, `/** 모든 화면을 감싸는 루트 레이아웃 */`)
  - JSX 구역 이름표 (예: `{/* 하단 액션 바 */}`)
- 안 쓰는 코드는 주석 처리하지 말고 지운다. 필요하면 git 기록에서 되살린다 (더미 데이터, 보류한 import·UI 포함)
- 변경 이력은 적지 않는다 (예: `9.3초 → 7.5초로 단축`). 이력은 커밋 메시지에 남긴다
- TODO는 한 줄로, 무엇이 생기면 무엇을 할지만 적는다. 배경 설명이 길면 이슈나 문서로 옮긴다

## 이름

파일 이름 규칙은 `docs/folder-structure.md`의 "이름 규칙"을 따른다.

- boolean은 `is` / `has` / `can` / `should`로 시작한다 (예: `isClosed`, `hasError`, `canApply`)
  - 컴포넌트 상태처럼 동사형이 더 자연스러우면 진행형도 쓴다 (예: `exiting`, `submitting`)
- 이벤트 핸들러는 컴포넌트 안에서 `handle` + 동작, props로 받을 때는 `on` + 동작 (예: `handleApply` → `onApply`)
- 목록은 복수형, 개수는 `~Count` (예: `meetups`, `newFriendCount`)
- 같은 개념은 API 필드 이름에 맞춰 한 단어로 통일한다 (예: 다시 만난 친구는 `reunited`. `reconnected`와 섞지 않음)
- 약어는 쓰지 않는다 (예: `btn` → `button`, `msg` → `message`). 관례적인 `e`(이벤트), `i`(인덱스), `id`, `url`은 허용
- 함수는 동사로 시작한다: 계산·변환은 `get` / `format` / `to` / `map`, 판단은 `is` / `has` (예: `formatPrice`, `toAppLanguage`, `mapApiMeetupToCard`)
- 상수는 `UPPER_SNAKE_CASE` (예: `MAX_LENGTH`, `FALLBACK_LANGUAGE`)
