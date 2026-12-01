## 기술 스택

- React + TypeScript + Vite
- Tailwind CSS
- Capacitor (모바일, 연동 진행 중)

## 디자인

- Figma MCP 연동
- 디자인 토큰/컴포넌트는 Figma 기준으로 구현
- 기존 컴포넌트가 있다면 재사용할 것

## 작업 방식

**작업 시작 전 `docs/workflow-rules.md`를 반드시 따를 것** (애매하면 사용자에게 묻기, main·develop 직접 커밋 금지, 작업 브랜치 규칙)

새로운 기능이나 구조를 만들 때는 코드를 바로 작성하지 말고, 어떤 기술/방식을 쓸 것이고 왜 그렇게 결정했는지 먼저 간단히 설명할 것. 사용자 확인 후 코드 작성 진행
오타 수정, 스타일 값 변경 등 사소한 수정은 위 절차 생략하고 바로 진행

## 개발 주의사항

- Capacitor 연동 시작함 (네이티브 설정은 konnect-capacitor 레포에서 진행). 여기서는 관련 플러그인(@capacitor/core, @capgo/capacitor-social-login 등) 추가 및 초기화 코드 작성 가능. 플러그인 초기화 코드는 `src/lib/`에 모듈로 두고 `main.tsx`에서 앱 시작 시 한 번만 호출할 것
- git commit은 한 줄로 간결하게
- 페이지 이동은 hash router로 만들 것
- API 연동 시 `docs/api/` 참고. 전체를 읽지 말고 작업 중인 도메인 파일 + `common.md`만 읽을 것
- 주석은 한글로 작성할 것
