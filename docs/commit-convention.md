# 커밋 컨벤션

## 형식

```
type(scope): 한글 설명
```

- **한 줄**로 간결하게 작성
- 콜론 앞에 공백 없음, 콜론 뒤에 공백 한 칸
- 설명은 한글로, 무엇을 왜 바꿨는지 알 수 있게

## type

| type       | 용도                                   |
| ---------- | -------------------------------------- |
| `feat`     | 새 기능                                |
| `fix`      | 버그 수정                              |
| `refactor` | 동작 변경 없는 코드 구조 개선          |
| `style`    | 스타일(CSS, 디자인 값) 변경            |
| `docs`     | 문서 변경                              |
| `chore`    | 설정, 의존성, 빌드 등 기타             |

- 위 6개만 사용. `temp` 등 다른 type 금지

## scope

- 선택 사항
- `src/features/`의 도메인 이름과 맞춘다: `auth`, `onboarding`, `home`, `meetup`, `community`, `mypage`
- 특정 도메인이 없는 변경(공용 컴포넌트, 설정, 문서 등)은 scope 생략

## 예시

```
feat(community): 댓글 신고 기능 추가
fix(auth): 학교 인증 후 홈으로 이동하지 않는 문제 수정
style: 공용 버튼 여백 Figma 값으로 수정
docs: 라우팅 규칙 문서 추가
chore: Capacitor 플러그인 버전 업데이트
```
