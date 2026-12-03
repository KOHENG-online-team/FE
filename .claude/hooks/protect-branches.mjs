// main·develop 브랜치 직접 커밋/푸시 차단 훅 (Claude Code PreToolUse)
// 규칙: docs/workflow-rules.md
import { execSync } from "node:child_process";

const PROTECTED = ["main", "develop"];

// 훅 입력(JSON)을 stdin에서 읽음
let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const command = input?.tool_input?.command;
if (typeof command !== "string") process.exit(0);

// 현재 브랜치 조회 (git 저장소가 아니면 빈 문자열)
function currentBranch() {
  try {
    return execSync("git rev-parse --abbrev-ref HEAD", {
      cwd: input.cwd || process.cwd(),
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    return "";
  }
}

function block(reason) {
  process.stderr.write(
    `[branch-protect] ${reason}\n` +
      "main·develop에는 직접 커밋/푸시할 수 없습니다. develop에서 작업 브랜치를 만들어 진행하세요 (docs/workflow-rules.md).\n",
  );
  process.exit(2);
}

const isProtectedRef = (ref) =>
  PROTECTED.some((b) => new RegExp(`(^|:)(refs/heads/)?${b}$`).test(ref));

// ; && || | 기준으로 명령을 나눠 각각 검사
const segments = command.split(/&&|\|\||;|\|/);

for (const segment of segments) {
  const tokens = segment.trim().split(/\s+/).filter(Boolean);
  const gitIndex = tokens.indexOf("git");
  if (gitIndex === -1) continue;

  // git 뒤의 전역 옵션(-c x=y, -C path 등)을 건너뛰고 하위 명령 찾기
  let i = gitIndex + 1;
  while (i < tokens.length && tokens[i].startsWith("-")) {
    if (tokens[i] === "-c" || tokens[i] === "-C") i++;
    i++;
  }
  const sub = tokens[i];
  const args = tokens.slice(i + 1);

  if (sub === "commit") {
    const branch = currentBranch();
    if (PROTECTED.includes(branch)) block(`현재 브랜치가 ${branch}입니다.`);
  }

  if (sub === "push") {
    if (args.includes("--all") || args.includes("--mirror")) {
      block("--all/--mirror 푸시는 보호 브랜치를 포함합니다.");
    }
    // 옵션이 아닌 인자: [원격, ...refspec]
    const positional = args.filter((a) => !a.startsWith("-"));
    const refspecs = positional.slice(1);
    const hit = refspecs.find(isProtectedRef);
    if (hit) block(`보호 브랜치(${hit})로 푸시하려고 합니다.`);
    if (refspecs.length === 0) {
      const branch = currentBranch();
      if (PROTECTED.includes(branch)) block(`현재 브랜치가 ${branch}입니다.`);
    }
  }
}

process.exit(0);
