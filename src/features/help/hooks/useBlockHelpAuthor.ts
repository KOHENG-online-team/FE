import { useMutation, useQueryClient } from "@tanstack/react-query";
import { blockHelpAnswerAuthor, blockHelpRequestAuthor } from "../api";
import { helpKeys } from "../queryKeys";

// 차단한 작성자의 글·답변이 목록에서 빠지도록 다시 불러옴
export function useBlockHelpAuthor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ target, id }: { target: "request" | "answer"; id: string }) =>
      target === "request" ? blockHelpRequestAuthor(id) : blockHelpAnswerAuthor(id),
    onSuccess: (_, { target }) => {
      void queryClient.invalidateQueries({
        queryKey: helpKeys.allRequests,
        // 글을 차단하면 상세 화면을 떠나므로 그 글은 다시 부르지 않음
        predicate: (query) => target === "answer" || query.queryKey[2] !== "detail",
      });
    },
  });
}
