import { useQuery } from "@tanstack/react-query";
import { getCommunityPost } from "../api";
import { communityKeys } from "../queryKeys";
import { mapApiPostToUi } from "../communityData";

/** 게시글 상세 (댓글 포함) */
export function useCommunityPost(id: string | undefined) {
  return useQuery({
    queryKey: communityKeys.post(id ?? ""),
    queryFn: () => getCommunityPost(id!),
    select: mapApiPostToUi,
    enabled: !!id,
  });
}
