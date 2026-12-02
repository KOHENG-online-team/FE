import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../../shared/hooks/useAuth";
import {
  createCommunityComment,
  type CommunityPost,
  type CreateCommunityCommentInput,
} from "../api";
import { communityKeys } from "../queryKeys";

/** 댓글 작성 */
export function useCreateComment(postId: string) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: (input: CreateCommunityCommentInput) =>
      createCommunityComment(postId, input),
    onSuccess: (created) => {
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
      // 내 정보가 없으면 작성자를 채울 수 없어 상세를 다시 조회
      if (!user) {
        void queryClient.invalidateQueries({
          queryKey: communityKeys.post(postId),
        });
        return;
      }
      // 상세를 다시 조회하지 않고 바로 반영. 작성 응답에는 author가 없어(조회 시에만 포함) 내 정보로 채움
      queryClient.setQueryData<CommunityPost>(
        communityKeys.post(postId),
        (prev) =>
          prev && {
            ...prev,
            comments: [
              ...(prev.comments ?? []),
              { ...created, author: user },
            ],
          },
      );
    },
  });
}
