import { useQuery } from "@tanstack/react-query";
import { fetchAllPages, usersApi } from "../../../shared/api";
import { userKeys } from "../../../shared/api/queryKeys";

// 도움 차단 목록과 섞어 시간순으로 보여줘야 해서 끝까지 받아옴
export function useBlockedUsers() {
  return useQuery({
    queryKey: userKeys.blocks,
    queryFn: () => fetchAllPages(usersApi.getBlockedUsers),
    // 다른 기기나 커뮤니티에서 차단한 결과를 들어올 때마다 반영
    staleTime: 0,
  });
}
