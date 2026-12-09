# 디자인 시스템

기준: Figma `Konnect version2` 파일의 **디자인 시스템** 페이지
https://www.figma.com/design/jPbX0joaz5lpZ0OaGpU21S/Konnect-version2-?node-id=40000116-1276

Figma가 정본이다. 코드 토큰은 `src/index.css`의 `@theme`에 정의하고, Figma와 다르거나 Figma에 없는 값이 필요하면 임의로 만들지 말고 사용자에게 확인할 것.

## 1. 컴포넌트 재사용 (퍼블리싱 규칙)

화면을 퍼블리싱할 때 화면 전체를 새로 만들지 않는다. **공통 컴포넌트가 있으면 반드시 그것을 쓴다.**

1. 만들기 전에 먼저 찾는다
   - 공용: `src/shared/components/`
   - 도메인: `src/features/{도메인}/components/`
   - Figma에서 컴포넌트(인스턴스)로 되어 있는지도 확인
2. 있으면 그대로 사용한다. 조금 다르면 새로 만들지 말고 기존 컴포넌트에 props/variant를 추가하는 방향으로 맞춘다
3. 없으면 만든다
   - 두 개 이상의 도메인에서 쓰이면 `src/shared/components/`, 한 도메인에서만 쓰이면 `src/features/{도메인}/components/`
   - Figma 컴포넌트 이름과 variant(예: `state=normal|disable`)를 props 이름에 맞춘다
4. 애매하면 물어본다
   - 기존 컴포넌트를 확장할지 새로 만들지, 공용인지 도메인 전용인지, Figma와 코드가 다를 때 어느 쪽을 따를지 등

### 현재 공용 컴포넌트 (`src/shared/components/`)

| 컴포넌트            | 용도                       |
| ------------------- | -------------------------- |
| `ActionSheet`       | 하단 액션 시트             |
| `Alert`             | 확인/취소 알림창           |
| `BackButton`        | 뒤로가기 버튼 (Figma Icon L back, 40px). 화면에서는 직접 쓰지 않고 `SubGnb`로 씀 |
| `CheckButton`       | Figma 등록 버튼 (`type=check`). `state=disable`은 `disabled` prop. 비활성이어도 눌렀을 때 안내가 필요하면 `onDisabledClick` |
| `CircleGlassButton` | 원형 글래스 버튼           |
| `GlassButton`       | 글래스 버튼                |
| `GlassSurface`      | 글래스 효과 배경 레이어 (`primary` 파란 유리, `secondary` 밝은 유리). 색이 확정되면 여기만 수정 |
| `CountryFlag`       | 국기 표시                  |
| `TitleInput`        | Figma Input `type=title` (글쓰기 제목). 입력 중 지우기·글자 수, 비운 채 벗어나면 빨간 밑줄 |
| `BodyTextarea`      | Figma Input `type=body` (글쓰기 내용). 높이 고정, 아래 글자 수 |
| `RoundCheckbox`     | Figma Round Checkbox. 모양만 그리고 누르는 영역은 라벨을 포함한 바깥 요소 |
| `EmptyMessage`      | 목록이 비었을 때 SubGnb 아래 가운데 문구 (Figma 알림 빈 화면 기준) |
| `ImageViewer`       | 사진 전체 화면 보기. 옆으로 밀어 넘김 (디자인 없이 임시로 정한 모양) |
| `ProfileImage`      | 동그란 프로필 사진. 사진이 없거나 주소가 깨지면 기본 프로필 |
| `Toast`, `ToastProvider` | 토스트 메시지         |
| `Toggle`            | 켜고 끄는 스위치 (48×28). 켜짐 색은 예외 hex `#0091ff` |
| `HomeBackground`    | 홈·도움·커뮤니티 공통 배경. 파란 그라데이션 진하기는 `tint` (기본 0.2, 도움 0.4) |
| `Icon`              | Figma Icon 컴포넌트 (아래 "아이콘" 참고) |
| `MainGnb`           | Figma GNB main. 소셜·도움·커뮤니티 탭 + 알림·마이페이지. 소셜의 월 선택은 `children`으로 넘김. 탭 글자 26px은 토큰에 없어 예외 |
| `SubGnb`            | Figma GNB sub. 뒤로가기 + `title` + 오른쪽(`onMore`면 더보기, `right`면 `CheckButton` 등). 상단 위치에 직접 붙음 |

컴포넌트를 추가/삭제하면 이 표도 함께 갱신할 것.

### Figma에 정의된 컴포넌트

| Figma 컴포넌트 | variant                                                        | 코드 |
| -------------- | -------------------------------------------------------------- | ---- |
| GNB            | 스타일=OS / main(socialing, commu, help) / sub(normal, check)   | main: `MainGnb` / sub: `SubGnb` / OS: 기기 상태 표시줄이라 구현 안 함 |
| Icon           | size=XS·M·L·XL, name=back, check, more, bell, mypage, user, send, plus, comment, heart, thumb, chevronRight, Circle Close | `Icon` (XL 제외, L back은 `BackButton`) |
| 버튼 (등록 버튼) | type=check, state=normal·disable                              | `CheckButton` |
| Input          | type=title·body (state=default·focus·done·error)               | `TitleInput`, `BodyTextarea` (둥근 유리 입력창 `type1=text`는 댓글 입력용, 미구현) |
| Round Checkbox | state=Checked·Unchecked                                        | `RoundCheckbox` |
| Tag_Status     | tagStatus=panding·progress·done                                | `HelpStateTag` (`features/help`, 도움 전용) |

### 아이콘

- `<Icon name="more" size="M" className="text-gray-100" />`처럼 쓴다. SVG를 화면에서 직접 import 하지 않는다
- Figma에 있는 size·name 조합만 쓸 수 있다 (없는 조합은 타입 오류). 필요하면 임의로 만들지 말고 디자이너에게 요청
- 크기는 Figma 안전박스 그대로다. SVG를 그림만 잘라내지 않고 여백까지 포함해 내보낸다

| size | 안전박스 | 코드 | name |
| --- | --- | --- | --- |
| XS | 20 × 20 | `size-5` (1.25rem) | circleClose, chevronRight, comment, heart |
| M | 24 × 24 | `size-6` (1.5rem) | check, user, send, plus, more, thumb |
| L | 40 × 40 | `size-10` (2.5rem) | mypage, more, bell |

- 한 가지 색인 아이콘은 `currentColor`라 `text-*` 클래스로 색을 정한다. 여러 색이 섞인 mypage·user·bell은 Figma 색 그대로
- bell은 안 읽은 알림 빨간 점을 뺀 모양이다. 알림 API가 생기면 점은 따로 그린다
- XL back·XL check·L back은 원형 배경이 포함된 버튼이라 Icon에서 뺐다. 뒤로가기는 `BackButton`, 등록은 등록 버튼 컴포넌트로 다룬다
- 파일 위치: `src/assets/icons/{size}/{name}.svg` (파일 이름은 kebab-case). 추가하면 `Icon.tsx`의 `ICONS`에도 등록
- Figma에서 내보낸 SVG에는 디자인 시스템 페이지 배경(회색 사각형, 보라 점선 틀)이 같이 들어오므로 지우고, 색을 `currentColor`로 바꾼다
- clipPath·mask는 쓰지 않는다. 같은 아이콘이 한 화면에 여러 번 나오면 id가 겹쳐, 첫 번째가 숨겨졌을 때 나머지가 깨질 수 있다. 잘라낸 모양은 path로 그린다
  - 예외: heart는 Figma에서 선이 안쪽 정렬이라 mask가 남아 있다. TODO: 디자이너가 선을 가운데 정렬로 바꾸면 다시 내보내기

## 2. 타이포그래피

- 폰트: **Pretendard**
- 자간: 모든 단계 0
- 굵기는 Figma에서 해당 요소에 적용된 값을 따른다 (`font-bold` 등 별도 클래스)

### 반응형 원칙 (px 사용 금지)

- 루트 글자 크기가 화면 폭에 따라 변한다: `html { font-size: clamp(14px, 4.1vw, 18px) }`
- 그래서 글자 크기·행간은 **rem**으로 정의한다 (Figma px ÷ 16). px로 고정하지 않는다
- Display·Title 단계는 좁은 화면에서 한 줄 제목이 넘치지 않도록 `clamp(최소rem, 디자인rem×4.1vw, 디자인rem)`으로 추가 축소한다
- 토큰 하나에 크기와 행간을 함께 정의한다 (`--text-{이름}`, `--text-{이름}--line-height`). 클래스 하나로 둘 다 적용됨
- 그림자도 rem으로 쓴다 (예: `shadow-[0_0.5rem_2.5rem_0_rgba(0,0,0,0.12)]`)
- TODO: 기존 px 그림자를 별도 브랜치에서 rem으로 정리. `shadow-[0px_…]` 클래스(PostCard, EmptyMonthState, InfoCard, Onboarding4·5·6, ActionSheet, Alert, CheckButton, Toast)와 `style={{ boxShadow: "0px …" }}`(CommentInput, EmptyMonthState, MeetupCard, meetup Detail, BackButton, CircleGlassButton, GlassButton)

### 단계

| Figma 이름     | 크기 / 행간 (px) | 코드 클래스            | 크기                  |
| -------------- | ---------------- | ---------------------- | --------------------- |
| Display 1      | 56 / 72          | `text-display-1`       | clamp (최대 3.5rem)   |
| Display 2      | 40 / 52          | `text-display-2`       | clamp (최대 2.5rem)   |
| Title 1        | 36 / 48          | `text-title-1`         | clamp (최대 2.25rem)  |
| Title 2        | 28 / 38          | `text-title-2`         | clamp (최대 1.75rem)  |
| Title 3        | 24 / 32          | `text-title-3`         | clamp (최대 1.5rem)   |
| Heading 1      | 22 / 30          | `text-heading-1`       | 1.375rem              |
| Heading 2      | 20 / 28          | `text-heading-2`       | 1.25rem               |
| Headline 3     | 18 / 26          | `text-headline-3`      | 1.125rem              |
| Body/Normal    | 16 / 24          | `text-body`            | 1rem                  |
| Body/Reading   | 16 / 26          | `text-body-reading`    | 1rem                  |
| Label 1/Normal | 14 / 20          | `text-label-1`         | 0.875rem              |
| Label 1/Reading| 14 / 22          | `text-label-1-reading` | 0.875rem              |
| Caption 1      | 12 / 16          | `text-caption-1`       | 0.75rem               |
| Caption 2      | 10 / 14          | `text-caption-2`       | 0.625rem              |

- 위 표에 없는 글자 크기(`text-[15px]` 같은 임의 값)는 쓰지 않는다
- 행간은 토큰에 포함돼 있으므로 `leading-*`를 따로 주지 않는다. 예외: 버튼 글자 세로 정렬용 `leading-none`, Figma 줄 높이가 토큰 행간과 다른 곳 (아래 예외 표)
- 자간은 0이므로 `tracking-*`를 주지 않는다
- 게시글 본문, 댓글, 모임 소개처럼 여러 줄인 긴 글은 Reading(`text-body-reading`, `text-label-1-reading`), 나머지는 Normal
- Display·Title clamp 최소값은 디자인 크기의 약 75~83% (`src/index.css`)

### 판단 기준

- Figma 화면 디자인에는 텍스트 스타일이 연결돼 있지 않은 경우가 많다. 스타일 연결 여부가 아니라 **값이 어느 단계와 같은지**로 판단한다
- 디자인 시스템 컴포넌트 기준값: GNB main 탭 28px(Title 2), GNB main 월 선택 20px(Heading 2), GNB sub 제목 18px(Headline 3)
- 표에 없는 크기가 나오면 임의로 고르지 말고 사용자에게 확인

### 예외

| 위치 | 값 | 이유 |
| --- | --- | --- |
| `ActionSheet`, `Alert` | 17px, 자간 포함 | iOS 시스템 화면 기본 크기를 따름 |
| 홈 모임 카드 주차 숫자 (`text-display`) | 최대 48px | 어느 단계로 바꿀지 디자이너 확인 중. 답을 받으면 교체 후 토큰 삭제 |
| 도움 답변 입력 안내 (`HelpAnswerPrompt`) | 17px | Figma 값. iOS 입력창 기본 크기를 따름 |
| 도움 화면(홈 카드·필터·상세·답변·글쓰기 입력), 알림 항목, `MainGnb` 탭 | `leading-5`(20px), `leading-[1.5]` 등 Figma 줄 높이 | Figma 줄 높이가 토큰 행간과 달라 디자인과 맞추려고 지정. 예: 16px 제목 줄 높이 20(토큰 24), 12px 작성자·시간 20(토큰 16) |

## 3. 색상

**미정.** 디자인 리뉴얼 예정이라 Primary·Sub·Semantic 색상은 아직 확정되지 않았다.

- 현재 확정된 값은 Gray 10단계뿐이며 `src/index.css`에 `--color-gray-10` ~ `--color-gray-100`으로 정의돼 있다
- 새 색상이 필요하면 hex 값을 임의로 넣지 말고 사용자에게 확인할 것
- Figma의 Semantic Colors는 리뉴얼 전 값이라 쓰지 않는다. 캐릭터별로 메인 컬러가 바뀔 수 있어 확정 후 구조를 정한다
- 색상이 확정되면 이 섹션과 `@theme`을 함께 갱신

### 예외로 쓰는 hex 값

토큰이 생기면 교체한다.

| 위치 | 값 | 용도 |
| --- | --- | --- |
| 마이페이지 학교 인증 "미완료" | `#ff0004` | 경고 빨강 |
| 마이페이지 레벨 "N점", 댓글 전송 아이콘, 선택 체크, `Toggle` 켜짐, 도움 요청·채택 버튼, "도움 됐어요" 켜짐 | `#0091ff` | 강조 파랑 |
| 입력 오류 (글자 수·밑줄) | `#ff5f57` | 오류 빨강 |
| 도움 상태 태그 대기중·답변중·채택됨, 채택 안내 띠 배경 | 배경 `#c4ebfe`, 글자 `#0090fe` | 진행 중·채택 상태 |
| 마이페이지 레벨 진행 바 | `#71c3f3` → `#53a0ff`(27%) → `#5627ff` | 그라데이션 |

## 4. 기본 프로필 이미지

- 프로필 사진은 `ProfileImage`로 그린다. 사진이 없거나 주소가 깨지면 `src/shared/lib/defaultProfileImage.ts`의 `DEFAULT_PROFILE_IMAGE`를 보여준다
- 디자인 시스템 Icon `user`(M)를 이미지로 쓴다. 여백 없이 원이 꽉 차서 프로필 크기(40px, 60px 등)에 맞춰 늘려도 된다
