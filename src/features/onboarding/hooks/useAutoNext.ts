import { useEffect, useRef } from "react";

// 부모가 다시 그려져 onNext가 새 함수가 돼도 타이머가 처음부터 다시 시작되지 않도록 ref로 최신 값만 읽음
export function useAutoNext(onNext: () => void, delayMs: number) {
  const onNextRef = useRef(onNext);

  useEffect(() => {
    onNextRef.current = onNext;
  });

  useEffect(() => {
    const timer = setTimeout(() => onNextRef.current(), delayMs);
    return () => clearTimeout(timer);
  }, [delayMs]);
}
