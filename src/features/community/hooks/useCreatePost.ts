import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCommunityPost } from "../api";
import { communityKeys } from "../queryKeys";

/** 게시글 작성 */
export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCommunityPost,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
    },
  });
}
