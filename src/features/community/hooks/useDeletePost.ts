import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCommunityPost } from "../api";
import { communityKeys } from "../queryKeys";

/** 게시글 삭제 */
export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCommunityPost,
    // 삭제한 글의 상세 캐시는 화면을 떠나면 자동으로 정리됨 (보고 있는 중에 지우면 재조회가 일어나서 두지 않음)
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: communityKeys.posts });
    },
  });
}
