/**
 * 글자 수 제한을 넘는 입력이면 새로 넣은 부분만 들어갈 만큼 잘라 넣음.
 * 끝에서 자르면 중간에 입력할 때 원래 글의 끝이 지워지고, 이모지가 반으로 잘릴 수 있어서 코드 포인트 단위로 자름
 */
export function limitText(
  prev: string,
  next: string,
  max: number,
  measure: (value: string) => number = (value) => value.length,
): string {
  if (measure(next) <= max) return next;

  let start = 0;
  while (start < prev.length && start < next.length && prev[start] === next[start]) start += 1;
  let prevEnd = prev.length;
  let nextEnd = next.length;
  while (prevEnd > start && nextEnd > start && prev[prevEnd - 1] === next[nextEnd - 1]) {
    prevEnd -= 1;
    nextEnd -= 1;
  }

  const before = next.slice(0, start);
  const after = next.slice(nextEnd);
  const inserted = Array.from(next.slice(start, nextEnd));
  while (inserted.length > 0 && measure(before + inserted.join("") + after) > max) inserted.pop();
  const result = before + inserted.join("") + after;
  return measure(result) <= max ? result : prev;
}
