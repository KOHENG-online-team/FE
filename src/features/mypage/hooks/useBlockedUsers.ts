import { useInfiniteQuery } from "@tanstack/react-query";
import { usersApi } from "../../../shared/api";
import { userKeys } from "../../../shared/api/queryKeys";

const PAGE_SIZE = 20;

export function useBlockedUsers() {
  return useInfiniteQuery({
    queryKey: userKeys.blocks,
    queryFn: ({ pageParam }) => usersApi.getBlockedUsers(pageParam, PAGE_SIZE),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page * last.limit < last.total ? last.page + 1 : undefined,
    // 다른 기기나 커뮤니티에서 차단한 결과를 들어올 때마다 반영
    staleTime: 0,
  });
}
