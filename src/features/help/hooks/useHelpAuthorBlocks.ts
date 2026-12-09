import { useQuery } from "@tanstack/react-query";
import { fetchAllPages } from "../../../shared/api";
import { getHelpAuthorBlocks } from "../api";
import { helpKeys } from "../queryKeys";

// 커뮤니티 차단 목록과 섞어 시간순으로 보여줘야 해서 끝까지 받아옴
export function useHelpAuthorBlocks() {
  return useQuery({
    queryKey: helpKeys.authorBlocks,
    queryFn: () => fetchAllPages(getHelpAuthorBlocks),
    staleTime: 0,
  });
}
