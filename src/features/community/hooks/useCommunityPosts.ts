import { useQuery } from "@tanstack/react-query";
import type { PaginatedResult } from "../../../shared/api";
import { getCommunityPosts, type CommunityPost } from "../api";
import { communityKeys } from "../queryKeys";
import { mapApiPostToUi } from "../communityData";

const toUiPosts = (res: PaginatedResult<CommunityPost>) =>
  res.items.map(mapApiPostToUi);

/** 게시글 목록 */
export function useCommunityPosts() {
  return useQuery({
    queryKey: communityKeys.posts,
    queryFn: () => getCommunityPosts(),
    select: toUiPosts,
  });
}
