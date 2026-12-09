import { useEffect, useRef } from "react";

interface LoadMoreOptions {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isError: boolean;
  fetchNextPage: () => unknown;
}

// 목록 끝에 둔 요소(ref)가 화면에 보이면 다음 페이지를 불러옴
export function useLoadMoreOnScroll<T extends HTMLElement>({
  hasNextPage,
  isFetchingNextPage,
  isError,
  fetchNextPage,
}: LoadMoreOptions) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target || !hasNextPage) return;
    const observer = new IntersectionObserver(([entry]) => {
      // 실패 후 바로 다시 요청하면 계속 실패를 반복하므로 멈춤
      if (entry.isIntersecting && !isFetchingNextPage && !isError) void fetchNextPage();
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isError, fetchNextPage]);

  return ref;
}
