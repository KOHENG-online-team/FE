# 작업 규칙

앱이 배포된 상태이고 지금은 다음 버전을 개발하는 중이다. 아래 규칙은 모든 작업에 적용한다.

## 1. 애매하면 반드시 물어보기

- 요구사항, 이름, 구조, 범위 등 판단이 애매한 부분은 추측해서 진행하지 말 것
- 선택지를 정리해서 사용자에게 묻고, 사용자가 고른 뒤에 진행할 것
- 사소하고 결과가 명확한 것(오타, 스타일 값 변경 등)만 묻지 않고 바로 진행

## 2. 브랜치 규칙

### 구조

```
main      ← 배포된 버전. release/* 에서만 병합
release/* ← 배포 준비(QA·버그픽스) 브랜치 (develop에서 분기)
develop   ← 다음 버전 통합 브랜치
feat/*    ← 실제 작업 브랜치 (develop에서 분기)
```

- `main`, `develop`에는 직접 커밋/푸시 금지
- 작업 시작 전 `develop`에서 작업 브랜치를 새로 만들 것
- 현재 브랜치가 `main`이나 `develop`이면 코드 수정 전에 먼저 브랜치부터 만들 것

### 브랜치 이름

- 형식: `type/설명` (설명은 영어 kebab-case)
- type: `feat`, `fix`, `refactor`, `chore`, `docs` 등
- 예: `refactor/folder-structure`, `feat/design-system`, `chore/harness`
- 브랜치명이 애매하면 만들기 전에 사용자에게 확인

### 병합

- 작업 중에는 로컬에서만 커밋하고, **push는 PR 만들기 직전에 한 번** 한다 (그 전에 후속 수정 커밋을 정리해서 force push가 필요 없게)
- 이미 push한 커밋을 고쳐야 하면(amend, rebase, force push) 먼저 사용자에게 확인
- 작업 브랜치 하나당 PR 하나로 `develop`에 올릴 것 (여러 작업을 한 PR로 묶지 않음)
- PR 생성 시 Claude가 커밋 내역을 보고 `.github/pull_request_template.md`(작업 내용 / 변경 이유) 양식에 맞춰 PR 제목과 설명을 작성해 사용자에게 전달
- Claude는 브랜치 작업·커밋·push·PR 생성까지만 진행. PR 병합은 사용자가 직접 함
- 배포 시 `develop`에서 `release/x.y.z` 브랜치를 따서 QA·버그픽스 진행 (네이티브 빌드·TestFlight 확인 순서는 konnect-capacitor 레포 CLAUDE.md 참고)
- QA 완료 후 `release/x.y.z` → `main` PR로 병합(사용자가 병합)하고 `main`에 태그(`vx.y.z`) 생성
- 이어서 `main`의 내용을 `develop`에 병합 (QA 중 수정사항 반영). **`main`에서 임시 브랜치 `chore/sync-main-vx.y.z`를 만들어 그 브랜치로 `develop`에 PR**한다
  - `release` → `develop`으로 하지 않는 이유: `main` 병합 때 `release/x.y.z`가 자동 삭제됨
  - `main` → `develop`으로 바로 PR하지 않는 이유: 기본 브랜치가 `develop`이라 `main`은 자동 삭제 대상이 되어 병합 순간 `main`이 지워짐 (v1.1.0 배포 때 실제로 발생)
- 병합 방식은 항상 **Create a merge commit**. Squash하면 `main`과 `develop`의 기록이 어긋나 다음 동기화 때 충돌이 생김
- `main`은 항상 스토어에 출시된 버전과 같은 코드다. GitHub의 "N commits behind develop" 안내는 정상이며, `develop`을 `main`으로 합치는 Sync 버튼은 누르지 않는다
- 버전: 기능 추가는 부 버전(1.**1**.0), 버그 수정만은 수정 버전(1.0.**1**), 리브랜딩·전면 개편은 주 버전(**2**.0.0)

### 브랜치 삭제

| 브랜치 | 삭제 시점 |
| --- | --- |
| 작업 브랜치(`feat/*` 등) | `develop` 병합 후 (자동 삭제) |
| `release/x.y.z` | `main` 병합 후 자동 삭제됨. 태그 `vx.y.z`로 그 시점 코드를 볼 수 있음 |
| `chore/sync-main-vx.y.z` | `develop` 병합 후 (자동 삭제) |
| `main`, `develop` | **삭제 금지.** PR의 출발(compare) 브랜치로 쓰지 않는다 |

- 심사 반려 등으로 배포 버전을 다시 고쳐야 하면, 병합된 PR의 **Restore branch**로 `release/x.y.z`를 되살리거나 태그에서 새로 따서 고친다
- `main` 동기화 전에는 QA 수정사항이 `develop`에 없으므로 이 병합을 빼먹지 않는다
- 무료 플랜 비공개 레포라 브랜치 보호로 삭제를 막을 수 없다. `main`·`develop`이 지워지면 병합된 PR 화면의 **Restore branch**로 되살린다 (지워지기 직전 커밋으로 복구되고, 병합 결과는 그대로 유지됨)

### 코드 리뷰

- PR 리뷰 봇은 사용하지 않음
- 큰 작업(구조 변경, 새 기능)은 PR 생성 전에 Claude Code에서 `/code-review` 실행 후 문제를 수정하고 push
- 문서 수정, 사소한 수정은 리뷰 생략

### 미정

- 배포된 버전의 긴급 수정(hotfix) 방식은 아직 정하지 않음. 필요해지면 사용자에게 확인

### 강제 장치

GitHub ruleset(브랜치 보호)은 무료 org의 private 레포라 적용할 수 없다. 대신 아래 두 가지로 막는다.

| 장치 | 대상 | 막는 것 | 상태 |
| --- | --- | --- | --- |
| Claude 훅 (`.claude/hooks/protect-branches.mjs`) | Claude Code | `main`·`develop`에서의 `git commit`, `main`·`develop`으로의 `git push` | 적용됨 |
| husky `pre-push` 훅 (`.husky/pre-push`) | 사람 포함 모든 로컬 push | `main`·`develop`으로의 직접 push | 적용됨 |

- husky는 `npm install` 시 `prepare` 스크립트로 자동 설치된다. clone 후 `npm install`을 꼭 실행할 것

- 둘 다 로컬 훅이라 `--no-verify` 등으로 우회할 수 있다. 우회하지 말 것
