import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createHelpAnswer } from "../api";
import { helpKeys } from "../queryKeys";

export function useCreateHelpAnswer(requestId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { body: string; images: File[] }) => createHelpAnswer(requestId, input),
    // 답변 수·상태가 목록과 상세에 모두 보여서 도움 요청 전체를 다시 불러옴
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: helpKeys.allRequests });
    },
  });
}
