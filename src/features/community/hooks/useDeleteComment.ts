import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCommunityComment, type CommunityPost } from "../api";
import { communityKeys } from "../queryKeys";

/** 댓글 삭제 */
export function useDeleteComment(postId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCommunityComment,
    onSuccess: (_result, commentId) => {
      queryClient.setQueryData<CommunityPost>(
        communityKeys.post(postId),
        (prev) =>
          prev && {
            ...prev,
            comments: prev.comments?.filter((c) => c.id !== commentId),
          },
      );
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
    },
  });
}
