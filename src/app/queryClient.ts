import { QueryCache, QueryClient } from "@tanstack/react-query";
import { ApiError } from "../shared/api";

export const queryClient = new QueryClient({
  // 조회 실패는 사용자에게 노출하지 않는 경우가 많아 개발자 확인용으로 한 곳에서 콘솔에 기록
  queryCache: new QueryCache({
    onError: (error, query) => {
      console.error("[Query] 조회 실패", query.queryKey, error);
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      // 4xx(인증 만료, 권한 없음, 없는 리소스 등)는 다시 요청해도 결과가 같아 재시도하지 않음
      retry: (failureCount, error) =>
        !(error instanceof ApiError && error.status < 500) && failureCount < 1,
    },
    mutations: {
      retry: false,
    },
  },
});
