import { useQuery } from "@tanstack/react-query";
import { getCommunityPost } from "../api";
import { communityKeys } from "../queryKeys";
import { mapApiPostToUi } from "../communityData";

export function useCommunityPost(id: string | undefined) {
  return useQuery({
    queryKey: communityKeys.post(id ?? ""),
    queryFn: () => getCommunityPost(id!),
    select: mapApiPostToUi,
    enabled: !!id,
  });
}
