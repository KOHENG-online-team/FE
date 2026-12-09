import { useEffect, useMemo } from "react";

const pendingRevokes = new Map<string, number>();

// 파일을 img에 쓸 임시 주소로 바꾸고, 화면에서 빠지면 지움
export function useObjectUrl(blob: Blob | undefined) {
  const url = useMemo(() => (blob ? URL.createObjectURL(blob) : undefined), [blob]);

  useEffect(() => {
    if (!url) return;
    // StrictMode는 effect를 정리했다가 곧바로 다시 실행하므로, 지우기를 한 박자 미뤘다가 다시 실행되면 취소함
    window.clearTimeout(pendingRevokes.get(url));
    pendingRevokes.delete(url);
    return () => {
      pendingRevokes.set(
        url,
        window.setTimeout(() => {
          URL.revokeObjectURL(url);
          pendingRevokes.delete(url);
        }),
      );
    };
  }, [url]);

  return url;
}
