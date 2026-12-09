import { useMutation, useQueryClient } from "@tanstack/react-query";
import { unblockHelpAuthor } from "../api";

export function useUnblockHelpAuthor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: unblockHelpAuthor,
    // 차단 목록뿐 아니라 해제한 사람의 글·답변이 보이는 목록도 다시 불러와야 해서 전체를 갱신
    onSuccess: () => {
      void queryClient.invalidateQueries();
    },
  });
}
