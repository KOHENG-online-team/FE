import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteHelpRequest } from "../api";
import { helpKeys } from "../queryKeys";

export function useDeleteHelpRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteHelpRequest,
    // 상세 화면이 아직 떠 있어서 상세까지 다시 부르면 지운 글을 조회해 404가 나므로 목록만 다시 불러옴
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: helpKeys.allRequests,
        predicate: (query) => query.queryKey[2] !== "detail",
      });
    },
  });
}
