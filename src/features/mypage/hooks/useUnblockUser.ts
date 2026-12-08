import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "../../../shared/api";

export function useUnblockUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: usersApi.unblockUser,
    onSuccess: () => {
      // 차단 목록뿐 아니라 해제한 사람의 글·댓글이 보이는 다른 도메인 목록도 다시 불러와야 해서 전체를 갱신
      void queryClient.invalidateQueries();
    },
  });
}
