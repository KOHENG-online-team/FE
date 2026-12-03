# KONNECT

유학생과 한국 대학생을 공통 관심사로 연결하는 글로벌 네트워킹 플랫폼

## 프로젝트 소개

KONNECT는 외국인 유학생과 한국 대학생을 공통 관심사 기반으로
검증된 오프라인 공간에서 연결하는 플랫폼입니다.
외국인의 한국 정착까지 함께 돕습니다.

## 기술 스택

- **Frontend** : React + TypeScript + Vite
- **Styling** : Tailwind CSS
- **Mobile** : Capacitor (앱 전용, 네이티브 설정은 konnect-capacitor 레포)

## 시작하기

1. `npm install`
2. `.env.example`을 복사해 `.env`를 만들고 `VITE_API_BASE_URL`에 서버 주소 입력 (없으면 시작 시 에러)
3. `npm run dev`

## Scripts

- `npm run dev`: 개발 서버 실행
- `npm run build`: 타입 체크 + 프로덕션 빌드
- `npm run lint`: ESLint 검사
- `npm run preview`: 빌드 결과 미리보기

## 문서

작업 규칙(브랜치·커밋·폴더 구조·디자인 시스템·라우팅·API)은 [`docs/`](./docs) 참고
