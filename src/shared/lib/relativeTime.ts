const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * 유튜브 방식 상대시간 ("방금 전", "5분 전", "3주 전", "2년 전" 등)
 * 각 단위는 내림으로 계산한다.
 */
export function formatRelativeTime(
  iso: string,
  now: Date = new Date(),
): string {
  // 기기 시계가 서버보다 느려서 미래 시간이 나와도 음수가 되지 않게 0으로 맞춤
  const diff = Math.max(0, now.getTime() - new Date(iso).getTime());

  if (diff < MINUTE) return "방금 전";
  if (diff < HOUR) return `${Math.floor(diff / MINUTE)}분 전`;
  if (diff < DAY) return `${Math.floor(diff / HOUR)}시간 전`;

  const days = Math.floor(diff / DAY);
  if (days < 7) return `${days}일 전`;
  if (days < 28) return `${Math.floor(days / 7)}주 전`;
  // 28~29일은 ÷30이 0, 360~364일은 12가 되므로 1~11개월로 맞춤
  if (days < 365)
    return `${Math.min(11, Math.max(1, Math.floor(days / 30)))}개월 전`;
  return `${Math.floor(days / 365)}년 전`;
}
