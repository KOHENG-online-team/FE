import { useMutation } from "@tanstack/react-query";
import { reportCommunityComment } from "../api";

export function useReportComment() {
  return useMutation({
    mutationFn: ({ commentId, reason }: { commentId: string; reason: string }) =>
      reportCommunityComment(commentId, { reason }),
  });
}
