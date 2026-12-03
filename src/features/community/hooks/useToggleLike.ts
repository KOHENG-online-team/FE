import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  likeCommunityPost,
  unlikeCommunityPost,
  type CommunityPost,
} from "../api";
import { communityKeys } from "../queryKeys";

/** 게시글 좋아요/취소. 변수는 누르기 전 좋아요 여부 */
export function useToggleLike(postId: string) {
  const queryClient = useQueryClient();
  const key = communityKeys.post(postId);

  return useMutation({
    mutationFn: (wasLiked: boolean) =>
      wasLiked ? unlikeCommunityPost(postId) : likeCommunityPost(postId),
    // 낙관적으로 먼저 반영하고 실패하면 되돌림
    onMutate: async (wasLiked) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<CommunityPost>(key);
      queryClient.setQueryData<CommunityPost>(
        key,
        (prev) =>
          prev && { ...prev, likeCount: prev.likeCount + (wasLiked ? -1 : 1) },
      );
      return { previous };
    },
    onError: (_error, _wasLiked, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous);
    },
    onSuccess: (result) => {
      queryClient.setQueryData<CommunityPost>(
        key,
        (prev) => prev && { ...prev, likeCount: result.likeCount },
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
    },
  });
}
